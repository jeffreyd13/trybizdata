#!/usr/bin/env python3
"""
Performance Testing Script for bizdata-kpi API
Measures latency for all GET routes across multiple backend providers
"""

import subprocess
import json
import time
from datetime import datetime
from typing import Dict, List, Optional, Tuple


class PerformanceTester:
    def __init__(self, urls: Dict[str, str], iterations: int = 10):
        self.urls = urls
        self.iterations = iterations
        self.timeout = 10
    
    def test_endpoint_with_curl(self, url: str) -> Optional[float]:
        """
        Test a single endpoint using curl and return latency in milliseconds.
        Returns None if request fails.
        """
        try:
            start_time = time.time()
            result = subprocess.run(
                ['curl', '-s', '-m', str(self.timeout), url],
                capture_output=True,
                timeout=self.timeout + 2
            )
            elapsed_time = time.time() - start_time
            
            if result.returncode == 0:
                return elapsed_time * 1000
            return None
        except Exception as e:
            print(f"Error testing {url}: {e}")
            return None
    
    def test_route(self, provider: str, route_path: str) -> Optional[Dict]:
        """Test a route for a specific provider and return latency stats."""
        base_url = self.urls[provider]
        full_url = base_url + route_path
        
        latencies = []
        
        print(f"  Testing [{provider}] {route_path}...", end=" ", flush=True)
        
        for i in range(self.iterations):
            latency = self.test_endpoint_with_curl(full_url)
            
            if latency is not None:
                latencies.append(latency)
            
            if i < self.iterations - 1:
                time.sleep(0.2)
        
        if latencies:
            avg_latency = sum(latencies) / len(latencies)
            min_latency = min(latencies)
            max_latency = max(latencies)
            
            print(f"OK (avg: {avg_latency:.2f}ms)")
            
            return {
                "provider": provider,
                "latencyInMs": round(avg_latency, 2),
                "minLatencyInMs": round(min_latency, 2),
                "maxLatencyInMs": round(max_latency, 2)
            }
        else:
            print("FAILED")
            return None
    
    def run_tests(self) -> Dict:
        """Run all tests and return results."""
        routes = [
            ("/api/", "Root API endpoint - Health check"),
            ("/api/auth/me", "Get current authenticated user"),
            ("/api/subscription/status", "Get subscription status"),
            ("/api/api-configs", "Get all API configurations"),
            ("/api/sheets/connections", "Get sheet connections"),
            ("/api/dashboard/stats", "Get dashboard statistics")
        ]
        
        results = []
        
        print("\n" + "="*70)
        print("STARTING PERFORMANCE TESTS")
        print("="*70)
        print(f"Iterations: {self.iterations}")
        print(f"Providers: {', '.join(self.urls.keys())}")
        print()
        
        for route_path, description in routes:
            print(f"\nRoute: {route_path}")
            print(f"Description: {description}")
            
            backend_results = []
            
            for provider in self.urls.keys():
                result = self.test_route(provider, route_path)
                if result:
                    backend_results.append(result)
            
            if backend_results:
                results.append({
                    "route": route_path,
                    "description": description,
                    "iterations": self.iterations,
                    "backend_perf_result": backend_results
                })
        
        # Format final output
        final_output = {
            "appName": "bizdata-kpi",
            "testDate": datetime.utcnow().isoformat() + "Z",
            "result": results
        }
        
        return final_output


def main():
    urls = {
        "preview": "https://bizdata-kpi.preview.emergentagent.com",
        "caddy": "https://bizdata-dashboard.emergent.host",
        "cloudflare": "https://bizdata-dashboard.emergent.host"
    }
    
    tester = PerformanceTester(urls=urls, iterations=10)
    results = tester.run_tests()
    
    # Print results
    print("\n" + "="*70)
    print("RESULTS")
    print("="*70)
    print(json.dumps(results, indent=2))
    
    # Save to file
    with open("/app/performance_results.json", "w") as f:
        json.dump(results, f, indent=2)
    
    print(f"\nResults saved to: /app/performance_results.json")
    
    return results


if __name__ == "__main__":
    main()
