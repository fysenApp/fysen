import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("candidate", Path(__file__).with_name("verify-ios-candidate.py"))
candidate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(candidate)

class CandidateTests(unittest.TestCase):
    def setUp(self):
        self.info = {
            "CFBundleIdentifier":"no.fysen.app", "CFBundleShortVersionString":"0.1.0",
            "CFBundleVersion":"1", "CFBundleDisplayName":"Fysen", "UIDeviceFamily":[1,2],
            "DTPlatformName":"iphoneos", "CFBundleSupportedPlatforms":["iPhoneOS"],
            "NSLocationWhenInUseUsageDescription":"Fysen uses location on request."
        }
    def test_valid(self):
        candidate.verify(self.info,"0.1.0","1")
    def test_invalid_identity_version_device_and_permission(self):
        for key, value in [("CFBundleIdentifier","no.fysen.qa.unified"),
            ("CFBundleShortVersionString","1.0.0"),("CFBundleVersion","2"),
            ("CFBundleDisplayName","Fysen QA"),("UIDeviceFamily",[1]),
            ("DTPlatformName","iphonesimulator"),("CFBundleSupportedPlatforms",["iPhoneSimulator"]),
            ("NSLocationWhenInUseUsageDescription",""),("UIBackgroundModes",["location"]),
            ("NSAppTransportSecurity",{"NSAllowsArbitraryLoads":True})]:
            with self.subTest(key=key), self.assertRaises(AssertionError):
                candidate.verify({**self.info,key:value},"0.1.0","1")

if __name__ == "__main__":
    unittest.main()
