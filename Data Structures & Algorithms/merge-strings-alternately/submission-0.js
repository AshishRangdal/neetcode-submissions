class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let len1 = word1.length,
            len2 = word2.length,
            i = 0,
            j = 0,
            s = "";
        while (i < len1 && j < len2) {
            s += word1[i++];
            s += word2[j++];
        }
        while (i < len1) {
            s += word1[i++];
        }
        while (j < len2) {
            s += word2[j++];
        }
        return s;
    }
}
