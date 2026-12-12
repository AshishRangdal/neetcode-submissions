
class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let str = "";
        for (let it of strs) {
            str += `${it.length}#${it}`;
        }
        return str;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let it = 0;
        const ans = [];

        while (it < str.length) {
            let count = "";

            while (str[it] !== "#") {
                count += str[it];
                it++;
            }

            it++;

            let len = Number(count);
            ans.push(str.slice(it, it + len));

            it += len;
        }

        return ans;
    }
}
