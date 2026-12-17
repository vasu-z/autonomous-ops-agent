import pytest
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from calculator import factorial, divide, find_max

def test_factorial_zero():
    assert factorial(0) == 1

def test_factorial_five():
    assert factorial(5) == 120

def test_factorial_one():
    assert factorial(1) == 1

def test_divide_normal():
    assert divide(10, 2) == 5.0

def test_divide_by_zero():
    with pytest.raises(ZeroDivisionError):
        divide(5, 0)

def test_find_max_empty():
    with pytest.raises(ValueError):
        find_max([])

def test_find_max_normal():
    assert find_max([3, 1, 4, 1, 5, 9]) == 9
