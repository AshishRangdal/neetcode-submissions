class Solution {
    numRescueBoats(people, limit) {
        people.sort((a, b) => a - b);

        let left = 0;
        let right = people.length - 1;
        let ans = 0;

        while (left <= right) {
            if (people[left] + people[right] <= limit) {
                left++;
            }

            right--;
            ans++;
        }

        return ans;
    }
}