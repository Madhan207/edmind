// Use native fetch


fetch('https://emkc.org/api/v2/piston/execute', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    language: 'java',
    version: '15.0.2',
    files: [{
      content: 'public class Main { public static void main(String[] args) { System.out.println("Hello"); } }'
    }]
  })
})
.then(r => r.text())
.then(console.log);
