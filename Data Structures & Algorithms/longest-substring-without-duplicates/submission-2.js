class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let maxi = 0;
        let left = 0;
        let mp = new Map();

        for (let right = 0; right < s.length; right++) {

            if (mp.has(s[right]) && mp.get(s[right]) >= left) {
                left = mp.get(s[right]) + 1;
            }

            mp.set(s[right], right);

            maxi = Math.max(maxi, right - left + 1);
        }

        return maxi;
    }
}