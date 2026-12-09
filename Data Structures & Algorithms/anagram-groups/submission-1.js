class Solution {
    groupAnagrams(strs) {
        const map = strs.reduce((acc, str) => {
            const key = str.split("").sort().join("");

            if (!acc.has(key)) {
                acc.set(key, []);
            }

            acc.get(key).push(str);

            return acc;
        }, new Map());

        return [...map.values()];
    }
}