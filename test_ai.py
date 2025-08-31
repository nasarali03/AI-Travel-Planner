#!/usr/bin/env python3
"""
Test script for the AI Travel Planning Bot
"""

import sys
from ai import generate_itinerary


def test_basic_functionality():
    """Test basic itinerary generation functionality."""
    print("=" * 60)
    print("🧪 Testing AI Travel Planning Bot")
    print("=" * 60)
    
    # Test case 1: Paris trip
    print("\n📍 Test 1: 5-day Paris trip")
    print("-" * 40)
    
    itinerary1 = generate_itinerary(
        destination="Paris",
        days=5,
        budget="medium",
        preferences="art, culture, and local food"
    )
    print(itinerary1)
    
    # Test case 2: Tokyo trip
    print("\n" + "=" * 60)
    print("\n📍 Test 2: 3-day Tokyo trip")
    print("-" * 40)
    
    itinerary2 = generate_itinerary(
        destination="Tokyo",
        days=3,
        budget="high",
        preferences="technology, anime, and traditional temples"
    )
    print(itinerary2)
    
    # Test case 3: Edge case - short trip
    print("\n" + "=" * 60)
    print("\n📍 Test 3: 1-day New York trip")
    print("-" * 40)
    
    itinerary3 = generate_itinerary(
        destination="New York",
        days=1,
        budget="low",
        preferences="museums and street food"
    )
    print(itinerary3)


def test_error_cases():
    """Test error handling."""
    print("\n" + "=" * 60)
    print("🚨 Testing Error Cases")
    print("=" * 60)
    
    # Test empty destination
    print("\n❌ Test: Empty destination")
    result1 = generate_itinerary("", 3, "medium", "sightseeing")
    print(f"Result: {result1}")
    
    # Test negative days
    print("\n❌ Test: Negative days")
    result2 = generate_itinerary("London", -1, "medium", "sightseeing")
    print(f"Result: {result2}")
    
    # Test too many days
    print("\n❌ Test: Too many days (40)")
    result3 = generate_itinerary("Berlin", 40, "medium", "history")
    print(f"Result: {result3}")


def interactive_test():
    """Interactive test where user can input their own parameters."""
    print("\n" + "=" * 60)
    print("🎯 Interactive Test")
    print("=" * 60)
    
    try:
        print("\nEnter your travel preferences:")
        
        destination = input("🏙️  Destination: ").strip()
        if not destination:
            destination = "Rome"
            print(f"Using default: {destination}")
        
        days_input = input("📅 Number of days: ").strip()
        try:
            days = int(days_input) if days_input else 3
        except ValueError:
            days = 3
            print(f"Invalid input, using default: {days} days")
        
        budget = input("💰 Budget (low/medium/high): ").strip().lower()
        if budget not in ["low", "medium", "high"]:
            budget = "medium"
            print(f"Using default budget: {budget}")
        
        preferences = input("🎯 Preferences: ").strip()
        if not preferences:
            preferences = "sightseeing and local culture"
            print(f"Using default: {preferences}")
        
        print("\n🔄 Generating your itinerary...")
        print("-" * 40)
        
        itinerary = generate_itinerary(destination, days, budget, preferences)
        print(itinerary)
        
    except KeyboardInterrupt:
        print("\n\n👋 Test cancelled by user.")
    except Exception as e:
        print(f"\n❌ Error during interactive test: {e}")


def main():
    """Main test function."""
    if len(sys.argv) > 1 and sys.argv[1] == "--interactive":
        interactive_test()
    else:
        # Run all tests
        test_basic_functionality()
        test_error_cases()
        
        print("\n" + "=" * 60)
        print("✅ All tests completed!")
        print("=" * 60)
        
        print("\n💡 To run interactive test:")
        print("   python test_ai.py --interactive")
        
        print("\n📋 Next steps:")
        print("   1. Add your API key to .env file")
        print("   2. Install dependencies: pip install -r requirements.txt")
        print("   3. Test with real API: python test_ai.py")


if __name__ == "__main__":
    main()
