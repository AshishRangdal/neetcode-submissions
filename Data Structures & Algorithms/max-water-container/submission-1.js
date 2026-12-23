class Solution {
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let ans = 0;

        while (left < right) {
            let width = right - left;

            let height = Math.min(
                heights[left],
                heights[right]
            );

            ans = Math.max(ans, width * height);

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return ans;
    }
}