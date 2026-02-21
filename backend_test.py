#!/usr/bin/env python3

import asyncio
import aiohttp
import json
import os
from typing import Optional

# Base URL from environment
BASE_URL = "https://ai-reply-generator.preview.emergentagent.com"
API_BASE = f"{BASE_URL}/api"

class AIReplyProTester:
    def __init__(self):
        self.session = None
        self.user_data = None
        self.session_cookie = None
        
    async def __aenter__(self):
        self.session = aiohttp.ClientSession()
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.session:
            await self.session.close()
    
    async def make_request(self, method: str, endpoint: str, data: dict = None, 
                          headers: dict = None, cookies: dict = None):
        """Make HTTP request to API"""
        url = f"{API_BASE}{endpoint}"
        
        # Add session cookie if available
        if self.session_cookie and not cookies:
            cookies = {"session": self.session_cookie}
        
        try:
            async with self.session.request(
                method, url, 
                json=data if data else None,
                headers=headers or {},
                cookies=cookies or {}
            ) as response:
                try:
                    result = await response.json()
                except:
                    result = {"error": "Invalid JSON response"}
                
                return {
                    "status": response.status,
                    "data": result,
                    "headers": dict(response.headers)
                }
        except Exception as e:
            return {
                "status": 0,
                "data": {"error": f"Request failed: {str(e)}"},
                "headers": {}
            }
    
    async def test_user_registration(self):
        """Test POST /api/auth/register"""
        print("\n🧪 Testing User Registration API...")
        
        test_user = {
            "name": "Maria Rodriguez",
            "email": "maria.rodriguez@testbusiness.com",
            "password": "securepass123"
        }
        
        response = await self.make_request("POST", "/auth/register", test_user)
        
        if response["status"] == 200 and response["data"].get("success"):
            self.user_data = response["data"]["user"]
            # Extract session cookie from Set-Cookie header
            set_cookie = response["headers"].get("set-cookie", "")
            if "session=" in set_cookie:
                cookie_part = set_cookie.split("session=")[1].split(";")[0]
                self.session_cookie = cookie_part
            print(f"✅ Registration successful - User ID: {self.user_data['id']}")
            return True
        else:
            print(f"❌ Registration failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_user_login(self):
        """Test POST /api/auth/login"""
        print("\n🧪 Testing User Login API...")
        
        login_data = {
            "email": "maria.rodriguez@testbusiness.com", 
            "password": "securepass123"
        }
        
        response = await self.make_request("POST", "/auth/login", login_data)
        
        if response["status"] == 200 and response["data"].get("success"):
            self.user_data = response["data"]["user"]
            # Extract session cookie
            set_cookie = response["headers"].get("set-cookie", "")
            if "session=" in set_cookie:
                cookie_part = set_cookie.split("session=")[1].split(";")[0]
                self.session_cookie = cookie_part
            print(f"✅ Login successful - Session established")
            return True
        else:
            print(f"❌ Login failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_session_management(self):
        """Test GET /api/auth/session"""
        print("\n🧪 Testing Session Management API...")
        
        response = await self.make_request("GET", "/auth/session")
        
        if response["status"] == 200 and response["data"].get("user"):
            print(f"✅ Session valid - User: {response['data']['user']['email']}")
            return True
        else:
            print(f"❌ Session invalid - Status: {response['status']}, Data: {response['data']}")
            return False
    
    async def test_business_config(self):
        """Test POST /api/business and GET /api/business"""
        print("\n🧪 Testing Business Configuration API...")
        
        if not self.user_data:
            print("❌ No user data available for business config test")
            return False
        
        # Create business config
        business_data = {
            "userId": self.user_data["id"],
            "name": "Restaurante El Buen Sabor",
            "type": "restaurante",
            "description": "Restaurante familiar especializado en comida tradicional mexicana con ingredientes frescos y auténticos sabores caseros.",
            "tone": "friendly",
            "language": "es"
        }
        
        # Test POST /api/business
        response = await self.make_request("POST", "/business", business_data)
        
        if response["status"] != 200:
            print(f"❌ Business creation failed - Status: {response['status']}, Error: {response['data']}")
            return False
        
        print("✅ Business configuration created successfully")
        
        # Test GET /api/business
        response = await self.make_request("GET", f"/business?userId={self.user_data['id']}")
        
        if response["status"] == 200 and response["data"].get("business"):
            business = response["data"]["business"]
            print(f"✅ Business retrieved - Name: {business['name']}, Type: {business['type']}")
            return True
        else:
            print(f"❌ Business retrieval failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_faq_management(self):
        """Test FAQ CRUD operations"""
        print("\n🧪 Testing FAQ Management API...")
        
        if not self.user_data:
            print("❌ No user data available for FAQ test")
            return False
        
        # Create FAQ
        faq_data = {
            "userId": self.user_data["id"],
            "question": "¿Cuáles son los horarios de atención?",
            "answer": "Estamos abiertos de lunes a domingo de 11:00 AM a 10:00 PM. Los fines de semana hasta las 11:00 PM."
        }
        
        # Test POST /api/faqs
        response = await self.make_request("POST", "/faqs", faq_data)
        
        if response["status"] != 200:
            print(f"❌ FAQ creation failed - Status: {response['status']}, Error: {response['data']}")
            return False
        
        faq_id = response["data"]["faq"]["id"]
        print(f"✅ FAQ created - ID: {faq_id}")
        
        # Create another FAQ
        faq_data2 = {
            "userId": self.user_data["id"],
            "question": "¿Hacen envíos a domicilio?",
            "answer": "Sí, realizamos entregas a domicilio en un radio de 5km. El costo del envío es de $2.50."
        }
        
        await self.make_request("POST", "/faqs", faq_data2)
        
        # Test GET /api/faqs
        response = await self.make_request("GET", f"/faqs?userId={self.user_data['id']}")
        
        if response["status"] == 200 and response["data"].get("faqs"):
            faqs = response["data"]["faqs"]
            print(f"✅ FAQs retrieved - Count: {len(faqs)}")
            
            # Test DELETE /api/faqs/{id}
            response = await self.make_request("DELETE", f"/faqs/{faq_id}")
            
            if response["status"] == 200:
                print("✅ FAQ deletion successful")
                return True
            else:
                print(f"❌ FAQ deletion failed - Status: {response['status']}")
                return False
        else:
            print(f"❌ FAQ retrieval failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_ai_generation(self):
        """Test POST /api/generate - AI Response Generation"""
        print("\n🧪 Testing AI Response Generation API...")
        
        if not self.user_data:
            print("❌ No user data available for AI generation test")
            return False
        
        # Test AI generation
        generate_data = {
            "userId": self.user_data["id"],
            "customerMessage": "Hola, me gustaría saber si tienen opciones vegetarianas y cuál es su especialidad de la casa."
        }
        
        response = await self.make_request("POST", "/generate", generate_data)
        
        if response["status"] == 200 and response["data"].get("response"):
            ai_response = response["data"]["response"]
            print(f"✅ AI response generated successfully")
            print(f"📝 Response: {ai_response[:100]}...")
            return True
        else:
            print(f"❌ AI generation failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_history_api(self):
        """Test GET /api/history"""
        print("\n🧪 Testing History API...")
        
        if not self.user_data:
            print("❌ No user data available for history test")
            return False
        
        response = await self.make_request("GET", f"/history?userId={self.user_data['id']}")
        
        if response["status"] == 200:
            history = response["data"].get("history", [])
            print(f"✅ History retrieved - Count: {len(history)} entries")
            return True
        else:
            print(f"❌ History retrieval failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_stripe_checkout(self):
        """Test POST /api/stripe/create-checkout"""
        print("\n🧪 Testing Stripe Checkout API...")
        
        if not self.user_data:
            print("❌ No user data available for Stripe checkout test")
            return False
        
        checkout_data = {
            "userId": self.user_data["id"],
            "originUrl": BASE_URL
        }
        
        response = await self.make_request("POST", "/stripe/create-checkout", checkout_data)
        
        if response["status"] == 200 and response["data"].get("url"):
            checkout_url = response["data"]["url"]
            session_id = response["data"]["sessionId"]
            print(f"✅ Stripe checkout session created")
            print(f"🔗 Checkout URL: {checkout_url}")
            print(f"📄 Session ID: {session_id}")
            
            # Test payment status check
            return await self.test_payment_status(session_id)
        else:
            print(f"❌ Stripe checkout failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def test_payment_status(self, session_id: str):
        """Test GET /api/stripe/status/{sessionId}"""
        print("\n🧪 Testing Payment Status API...")
        
        response = await self.make_request("GET", f"/stripe/status/{session_id}")
        
        if response["status"] == 200:
            status_data = response["data"]
            print(f"✅ Payment status retrieved")
            print(f"📊 Status: {status_data.get('status', 'unknown')}")
            print(f"💰 Payment Status: {status_data.get('payment_status', 'unknown')}")
            return True
        else:
            print(f"❌ Payment status check failed - Status: {response['status']}, Error: {response['data']}")
            return False
    
    async def run_all_tests(self):
        """Run comprehensive backend API tests"""
        print(f"🚀 Starting AI Reply Pro Backend API Tests")
        print(f"🔗 Base URL: {BASE_URL}")
        
        test_results = {}
        
        # Auth flow tests (high priority)
        test_results["registration"] = await self.test_user_registration()
        test_results["login"] = await self.test_user_login()
        test_results["session"] = await self.test_session_management()
        
        # Business and data tests
        test_results["business"] = await self.test_business_config()
        test_results["faqs"] = await self.test_faq_management()
        test_results["ai_generation"] = await self.test_ai_generation()
        test_results["history"] = await self.test_history_api()
        
        # Payment tests (critical focus)
        test_results["stripe_checkout"] = await self.test_stripe_checkout()
        
        # Summary
        print("\n" + "="*60)
        print("📋 BACKEND API TEST SUMMARY")
        print("="*60)
        
        passed = sum(1 for result in test_results.values() if result)
        total = len(test_results)
        
        for test_name, result in test_results.items():
            status = "✅ PASS" if result else "❌ FAIL"
            print(f"{test_name.upper():.<25} {status}")
        
        print(f"\n🎯 Overall Result: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 All backend APIs are working correctly!")
        else:
            failed_tests = [name for name, result in test_results.items() if not result]
            print(f"⚠️  Failed tests: {', '.join(failed_tests)}")
        
        return test_results


async def main():
    """Main test execution"""
    async with AIReplyProTester() as tester:
        await tester.run_all_tests()


if __name__ == "__main__":
    asyncio.run(main())