import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './Login.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken) {
    return <Navigate to="/" replace />
  }

  const onSubmitForm = async event => {
    event.preventDefault()

    setErrorMessage('')

    const userDetails = {
      email,
      password,
    }

    try {
      const response = await fetch(
        'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userDetails),
        },
      )

      const responseData = await response.json()

      if (response.ok) {
        const token = responseData.data.token

        Cookies.set('jwt_token', token)

        navigate('/', {replace: true})
      } else {
        setErrorMessage(responseData.message)
      }
    } catch (error) {
      setErrorMessage('Something went wrong')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">Go Business</h1>

        <p className="login-subtitle">
          Sign in to open your referral dashboard.
        </p>

        <form className="login-form" onSubmit={onSubmitForm}>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />

          <label htmlFor="password">Password</label>

          <input
            id="password"
            type="password"
            value={password}
            placeholder="••••••••••"
            onChange={event => setPassword(event.target.value)}
          />

          <button
            className="login-button"
            type="submit"
          >
            Sign in
          </button>

          {errorMessage && (
            <p className="error-message">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}

export default Login