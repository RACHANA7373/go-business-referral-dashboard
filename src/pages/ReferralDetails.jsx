import {useEffect, useState} from 'react'
import {Link, useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../components/Navbar'
import './ReferralDetails.css'

const ReferralDetails = () => {
  const {id} = useParams()

  const [referralData, setReferralData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    getReferralDetails()
  }, [])

  const getReferralDetails = async () => {
    const jwtToken = Cookies.get('jwt_token')

    try {
      const response = await fetch(
        `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      )

      const data = await response.json()

    if (response.ok && data.data) {
    // Shape 1
    if (
        data.data.referrals &&
        data.data.referrals.length > 0
    ) {
        setReferralData(data.data.referrals[0])
    }

    // Shape 2
    else if (data.data.id) {
        setReferralData(data.data)
    }

    else {
        setErrorMsg('Referral not found')
    }
    } else {
    setErrorMsg('Referral not found')
    }
    } catch (error) {
      setErrorMsg('Referral not found')
    }

    setIsLoading(false)
  }

  if (isLoading) {
    return (
      <>
        <Navbar />
        <h1 className='loading-text'>Loading Details...</h1>
      </>
    )
  }

  if (errorMsg !== '') {
    return (
      <>
        <Navbar />
        <h1>Referral not found</h1>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <div className="details-page">
        <Link to="/" className="back-link">
          ← Back to dashboard
        </Link>

        <h1 className="details-heading">
          Referral Details
        </h1>

        <p className="details-subtitle">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="card-header">
            <h2>{referralData.name}</h2>

            <span className="service-badge">
              {referralData.serviceName}
            </span>
          </div>

          <hr />

          <div className="detail-row">
            <span>REFERRAL ID</span>
            <strong>{referralData.id}</strong>
          </div>

          <div className="detail-row">
            <span>NAME</span>
            <strong>{referralData.name}</strong>
          </div>

          <div className="detail-row">
            <span>SERVICE NAME</span>
            <strong>{referralData.serviceName}</strong>
          </div>

          <div className="detail-row">
            <span>DATE</span>
            <strong>
              {referralData.date.replaceAll('-', '/')}
            </strong>
          </div>

          <div className="detail-row">
            <span>PROFIT</span>
            <strong>
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              }).format(referralData.profit)}
            </strong>
          </div>
        </div>
      </div>
    </>
  )
}

export default ReferralDetails