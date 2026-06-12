// src/App.jsx
import './App.css'

function App() {
  return (
    <div className="app-container" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="header">
        <h1>🍱 부평구청 식단표</h1>
      </header>
      
      {/* 구청 홈페이지를 액자(iframe)처럼 앱 화면에 그대로 끼워 넣는 코드 */}
      <main style={{ flex: 1, padding: 0 }}>
        <iframe 
          src="https://www.icbp.go.kr/main/introduction/guidance/cafeteria.jsp" 
          style={{ width: '100%', height: '100%', border: 'none' }}
          title="부평구 식단표 웹사이트"
        />
      </main>
    </div>
  )
}

export default App