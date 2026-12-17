def factorial(n):
    """Calculate factorial - has off-by-one bug."""
    if n < 0:
        raise ValueError("Factorial not defined for negative numbers")
    result = 1
    # BUG: should be range(1, n+1) but uses range(1, n) - misses last multiplication
    for i in range(1, n):
        result *= i
    return result

def divide(a, b):
    """Divide a by b - has division by zero bug."""
    # BUG: returns None when b == 0 instead of raising ZeroDivisionError
    if b == 0:
        return None
    return a / b

def find_max(lst):
    """Find maximum in list - raises IndexError instead of ValueError."""
    # BUG: raises IndexError instead of specification-required ValueError
    if not lst:
        raise IndexError("list is empty")
    max_val = lst[0]
    for item in lst:
        if item > max_val:
            max_val = item
    return max_val
