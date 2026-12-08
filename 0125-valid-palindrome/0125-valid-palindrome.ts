

function isPalindrome(s: string): boolean {
    
    s = s.split('').filter(c => {
        let charCode = c.charCodeAt(0);
        if (!(charCode > 47 && charCode < 58) &&
            !(charCode > 96 && charCode < 123) &&
            !(charCode > 64 && charCode < 91)) {
            // Character is not alphanumeric
            return false;
        }
        return true
    }).map(c => c.toLowerCase()).join('')
    
    for(let i = 0; i < s.length / 2; i++) {
        if(s[i] !== s[s.length - 1 - i]) {
            return false
        }
    }
    return true
};