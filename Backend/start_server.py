#!/usr/bin/env python
import os
import sys
import subprocess

def main():
    print("Starting Django server...")
    print("Current directory:", os.getcwd())
    
    # Set Django settings
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Backend.settings')
    
    try:
        # Try to import Django to verify installation
        import django
        print(f"Django version: {django.get_version()}")
        django.setup()
        print("Django setup completed successfully")
        
        # Run migrations
        print("Running migrations...")
        subprocess.run([sys.executable, 'manage.py', 'migrate'], check=True)
        print("Migrations completed")
        
        # Start server
        print("Starting development server on http://127.0.0.1:8000")
        subprocess.run([sys.executable, 'manage.py', 'runserver', '127.0.0.1:8000'])
        
    except Exception as e:
        print(f"Error: {e}")
        return 1
    
    return 0

if __name__ == '__main__':
    sys.exit(main())
