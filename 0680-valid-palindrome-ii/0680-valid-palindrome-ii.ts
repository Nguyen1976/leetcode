function validPalindrome(s: string): boolean {
    let left = 0, right = s.length - 1
    while(left < right) {
        if(s[left] !== s[right]) {
            return isValid(s, left + 1, right) || isValid(s, left, right - 1)
        }
        left++
        right--
    }

    return true
};

function isValid(s: string, left: number, right: number): boolean {
    const mid = left + Math.floor((right - left) / 2);
    for (let i = left; i <= mid; i++) {
        if (s[i] !== s[right - (i - left)]) {
            return false;
        }
    }

    return true
}
/**
nddbaagbd
 */