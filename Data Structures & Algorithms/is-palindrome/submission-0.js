class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let low = 0;
        let high = s.length - 1;

        while (low < high) {
            while (low < high && !/[a-z0-9]/i.test(s[low])) {
                low++;
            }

            while (low < high && !/[a-z0-9]/i.test(s[high])) {
                high--;
            }

            if (s[low].toLowerCase() !== s[high].toLowerCase()) {
                return false;
            }

            low++;
            high--;
        }

        return true;
    }
}