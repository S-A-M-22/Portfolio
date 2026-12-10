// Skills ticker content
const words="Software Engineering|Full-Stack Development|Machine Learning|Python|Java|TypeScript|React|SQL|AWS|CI/CD|Agile|DevOps|Embedded Systems|OpenCV|LLM|Unity|Web Development|PostgreSQL".split('|'),row=words.map(w=>`<span>${w}</span>`).join('');
$('#wtk').innerHTML=row+row;
