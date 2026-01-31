import requests
import sys
from datetime import datetime

class MimiDecoAPITester:
    def __init__(self, base_url="https://mimi-deco.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   Response keys: {list(response_data.keys())}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    'name': name,
                    'endpoint': endpoint,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'name': name,
                'endpoint': endpoint,
                'error': str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_services_endpoint(self):
        """Test services endpoint"""
        success, response = self.run_test("Services API", "GET", "services", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} services")
            if len(response) > 0:
                service = response[0]
                required_fields = ['id', 'title', 'description', 'icon']
                missing_fields = [field for field in required_fields if field not in service]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in service: {missing_fields}")
                else:
                    print(f"   ✅ Service structure valid")
        return success

    def test_portfolio_endpoint(self):
        """Test portfolio endpoint"""
        success, response = self.run_test("Portfolio API", "GET", "portfolio", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} portfolio items")
            if len(response) > 0:
                project = response[0]
                required_fields = ['id', 'title', 'category', 'image_url', 'description']
                missing_fields = [field for field in required_fields if field not in project]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in project: {missing_fields}")
                else:
                    print(f"   ✅ Portfolio structure valid")
        return success

    def test_testimonials_endpoint(self):
        """Test testimonials endpoint"""
        success, response = self.run_test("Testimonials API", "GET", "testimonials", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} testimonials")
            if len(response) > 0:
                testimonial = response[0]
                required_fields = ['id', 'name', 'location', 'content', 'rating']
                missing_fields = [field for field in required_fields if field not in testimonial]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in testimonial: {missing_fields}")
                else:
                    print(f"   ✅ Testimonial structure valid")
        return success

    def test_contact_endpoint(self):
        """Test contact form submission"""
        test_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "06 12 34 56 78",
            "project_type": "Décoration Salon",
            "message": "Test message for contact form"
        }
        
        success, response = self.run_test("Contact Form", "POST", "contact", 200, test_data)
        if success:
            if response.get('success'):
                print(f"   ✅ Contact form response valid")
            else:
                print(f"   ⚠️  Contact form response missing success field")
        return success

    def test_contacts_list_endpoint(self):
        """Test contacts list endpoint (admin)"""
        return self.run_test("Contacts List", "GET", "contacts", 200)

def main():
    print("🚀 Starting Mimi Deco API Tests")
    print("=" * 50)
    
    tester = MimiDecoAPITester()
    
    # Run all tests
    tests = [
        tester.test_root_endpoint,
        tester.test_services_endpoint,
        tester.test_portfolio_endpoint,
        tester.test_testimonials_endpoint,
        tester.test_contact_endpoint,
        tester.test_contacts_list_endpoint,
    ]
    
    for test in tests:
        test()
    
    # Print summary
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failed in tester.failed_tests:
            if 'error' in failed:
                error_msg = failed['error']
            else:
                error_msg = f"Status {failed.get('actual')} (expected {failed.get('expected')})"
            print(f"   - {failed['name']}: {error_msg}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())