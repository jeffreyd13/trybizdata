#!/usr/bin/env python3
"""
Comprehensive Performance Testing Script for bizdata-kpi API
Tests all GET routes across multiple backend providers

Usage:
    python3 performance_test_final.py [--iterations 10] [--timeout 10]

Routes Tested:
    - /api/                     (Health check)
    - /api/auth/me              (Get current user)
    - /api/subscription/status  (Get subscription status)
    - /api/api-configs          (Get API configurations)
    - /api/sheets/connections   (Get sheet connections)
    - /api/dashboard/stats      (Get dashboard statistics)
"""

import asyncio
import httpx
import json
import time
import sys
from datetime import datetime
from typing import Dict, List, Optional, Tuple
import argparse


class APIPerformanceTester:
    """Test API performance across multiple providers."""
    
    def __init__(self, urls: Dict[str, str], iterations: int = 10, timeout: int = 10):
        """
        Initialize the tester.
        
        Args:
            urls: Dictionary with provider names and URLs
            iterations: Number of iterations per endpoint
            timeout: Request timeout in seconds
        """
        self.urls = urls
        self.iterations = iterations
        self.timeout = timeout
        
        # All discovered GET routes from the API
        self.routes = [
            {
                "path": "/api/",
                "description": "Root API endpoint - Health check"
            },
            {
                "path": "/api/auth/me",
                "description": "Get current authenticated user"
            },
            {
                "path": "/api/subscription/status",
                "description": "Get subscription status"
            },
            {
                "path": "/api/api-configs",
                "description": "Get all API configurations"
            },
            {
                "path": "/api/sheets/connections",
                "description": "Get sheet connections"
            },
            {
                "path": "/api/dashboard/stats",
                "description": "Get dashboard statistics"
            }
        ]
    
    async def test_endpoint(self, url: str, provider: str) -> Optional[float]:
        """
        Test a single endpoint and return latency in milliseconds.
        
        Returns None if the request fails.
        """
        try:
            timeout = httpx.Timeout(float(self.timeout))
            async with httpx.AsyncClient(timeout=timeout) as client:
                start_time = time.time()
                response = await client.get(url, follow_redirects=True)
                elapsed = (time.time() - start_time) * 1000
                
                if response.status_code < 500:
                    return elapsed
                return None
        except asyncio.TimeoutError:
            return None
        except Exception as e:
            return None
    
    async def test_route(self, provider: str, route_path: str) -> Optional[Dict]:
        """Test a route for a specific provider and return statistics."""
        base_url = self.urls[provider]
        full_url = base_url + route_path
        
        latencies = []
        
        for i in range(self.iterations):
            latency = await self.test_endpoint(full_url, provider)
            if latency is not None:
                latencies.append(latency)
            
            if i < self.iterations - 1:
                await asyncio.sleep(0.1)
        
        if latencies:
            return {
                "provider": provider,
                "latencyInMs": int(sum(latencies) / len(latencies)),
                "minLatencyInMs": int(min(latencies)),
                "maxLatencyInMs": int(max(latencies))
            }
        return None
    
    async def run_tests(self) -> Dict:
        """Run all tests and return results."""
        results = []
        
        print("\n" + "="*70)
        print("API PERFORMANCE TESTING")
        print("="*70)
        print(f"Application: bizdata-kpi")
        print(f"Iterations: {self.iterations}")
        print(f"Timeout: {self.timeout}s")
        print(f"Providers: {', '.join(self.urls.keys())}")
        print()
        
        for route_info in self.routes:
            route_path = route_info["path"]
            description = route_info["description"]
            
            print(f"Testing: {route_path}")
            
            backend_results = []
            
            for provider in self.urls.keys():
                result = await self.test_route(provider, route_path)
                if result:
                    backend_results.append(result)
                    print(f"  [{provider:12}] avg={result['latencyInMs']:4}ms, "
                          f"min={result['minLatencyInMs']:4}ms, "
                          f"max={result['maxLatencyInMs']:4}ms")
            
            if backend_results:
                results.append({
                    "route": route_path,
                    "description": description,
                    "iterations": self.iterations,
                    "backend_perf_result": backend_results
                })
            
            print()
        
        # Format results
        final_output = {
            "appName": "bizdata-kpi",
            "testDate": datetime.utcnow().isoformat() + "Z",
            "result": results
        }
        
        return final_output


def main():
    """Main entry point."""
    parser = argparse.ArgumentParser(
        description="Performance test API endpoints across multiple providers"
    )
    parser.add_argument(
        "--iterations",
        type=int,
        default=10,
        help="Number of iterations per endpoint (default: 10)"
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=10,
        help="Request timeout in seconds (default: 10)"
    )
    
    args = parser.parse_args()
    
    # URLs to test
    urls = {
        "preview": "https://bizdata-kpi.preview.emergentagent.com",
        "caddy": "https://bizdata-dashboard.emergent.host",
        "cloudflare": "https://bizdata-dashboard.emergent.host"
    }
    
    # Run tests
    tester = APIPerformanceTester(
        urls=urls,
        iterations=args.iterations,
        timeout=args.timeout
    )
    
    results = asyncio.run(tester.run_tests())
    
    # Print results
    print("\n" + "="*70)
    print("RESULTS")
    print("="*70)
    print(json.dumps(results, indent=2))
    
    # Save to file
    with open("/app/performance_results.json", "w") as f:
        json.dump(results, f, indent=2)
    
    print(f"\nResults saved to: /app/performance_results.json")
    
    return 0


if __name__ == "__main__":
    sys.exit(main())
