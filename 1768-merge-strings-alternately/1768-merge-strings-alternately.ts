function mergeAlternately(word1: string, word2: string): string {
    let result = ""
    const length1 = word1.length
    const length2 = word2.length
    for(let i = 0; i < (length1 > length2 ? length2 : length1); i++) {
        result += word1[i]
        result += word2[i]
    }
    console.log(result)

    if(length1 == length2) return result
    return result += (length1 > length2 ? 
    word1.slice(length2, length1) : 
    word2.slice(length1, length2)
    )
};