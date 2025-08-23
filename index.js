export default function Home() {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100vh"}}>
      <h1>🚀 Neo V6 EA Godmode Final</h1>
      <p>Deployed with Next.js 13 + Vercel</p>
      <p><strong>API URL:</strong> {process.env.NEXT_PUBLIC_API_URL}</p>
      <p><strong>App Env:</strong> {process.env.NEXT_PUBLIC_APP_ENV}</p>
    </div>
  );
}