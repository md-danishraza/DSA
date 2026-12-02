

def minSubArrayLen(self, target: int, nums: list[int]) -> int:
        min_len = float('inf')
        curr_sum = 0
        left = 0

        for right in range(len(nums)):
            # 1. Add the current element to our window
            curr_sum += nums[right]

            # 2. While the window meets the target, shrink it from the left
            while curr_sum >= target:
                new_len = right - left + 1
                min_len = min(min_len, new_len)  # Keep the smallest length
                
                curr_sum -= nums[left]  # Remove the left element from the sum
                left += 1               # Shrink the window

        # 3. Return 0 if no valid subarray was found, otherwise return the min length
        return 0 if min_len == float('inf') else min_len