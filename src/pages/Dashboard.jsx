import {useEffect, useState} from 'react'
import Cookies from 'js-cookie'
import Navbar from '../components/Navbar'
import './Dashboard.css'
import {
  FaDollarSign,
  FaPercentage,
  FaLink,
  FaHourglassHalf,
  FaMoneyBill,
  FaCoins,
  FaUsers,
  FaExchangeAlt,
} from 'react-icons/fa'
import {useNavigate} from 'react-router-dom'
import Footer from '../components/Footer'


const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)
  
  const navigate = useNavigate()

  const apiData = dashboardData?.data || dashboardData

  useEffect(() => {
  getDashboardData()
    }, [search, sort])

  const getDashboardData = async () => {
    const jwtToken = Cookies.get('jwt_token')

    try {
      const response = await fetch(
        `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?search=${search}&sort=${sort}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      )

      const data = await response.json()

      console.log(data)

      if (response.ok) {
        setDashboardData(data)
      } else {
        setErrorMsg(data.message || 'Something went wrong')
      }
    } catch (error) {
      setErrorMsg('Failed to fetch data')
    }

    setIsLoading(false)
  }

  if (isLoading) {
    return (
      <>
        <Navbar />
        <h1 className="loading-text">Loading dashboard...</h1>
      </>
    )
  }

  if (errorMsg !== '') {
    return (
      <>
        <Navbar />
        <p role="alert" className="error-text">
          {errorMsg}
        </p>
      </>
    )
  }

  const iconMap = {
  balance: <FaDollarSign />,
  discountPct: <FaMoneyBill />,
  totalRef: <FaLink />,
  discountAmt: <FaHourglassHalf />,
  commissionAmt: <FaPercentage />,
  totalEarn: <FaCoins />,
  commissionDisc: <FaUsers />,
  bankTransfer: <FaExchangeAlt />,
    }

    const copyLink = () => {
        navigator.clipboard.writeText(
        apiData.referral.link,
        )
    }

    const copyCode = () => {
        navigator.clipboard.writeText(
        apiData.referral.code,
        )
    }


    const referrals = apiData.referrals

    const itemsPerPage = 10

    const totalPages = Math.ceil(
    referrals.length / itemsPerPage,
    )

    const startIndex = (currentPage - 1) * itemsPerPage

    const endIndex = startIndex + itemsPerPage

    const currentReferrals = referrals.slice(
    startIndex,
    endIndex,
    )

    

  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <div className="dashboard-header">
        <h1 className="dashboard-heading">Referral Dashboard</h1>

        <p className="dashboard-subtitle">
            Track your referrals, earnings, and partner activity in one place.
        </p>
        </div>

        <section
          className="overview-section"
          aria-label="Overview metrics"
        >
          <h2 className="section-title">Overview</h2>

          <div className="metrics-grid">
            {apiData.metrics.map(metric => (
              <div
                key={metric.id}
                className="metric-card"
              >
                <div className="metric-icon">
                {iconMap[metric.id]}
                </div>

                <h3 className="metric-value">
                  {metric.value}
                </h3>

                <p className="metric-label">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>





        

        <section className="service-summary-section" aria-label="Service summary">
            <h2 className="service-summary-title">Service summary</h2>

            <div className="service-summary-grid">
                <div className="summary-item">
                    <p className="summary-label">Service</p>
                    <p className="summary-value">
                        {apiData.serviceSummary.service}
                    </p>
                </div>

                <div className="summary-item">
                    <p className="summary-label">Your Referrals</p>
                    <p className="summary-value">
                    {apiData.serviceSummary.yourReferrals}
                    </p>
                </div>

                <div className="summary-item">
                    <p className="summary-label">Active Referrals</p>
                    <p className="summary-value">
                    {apiData.serviceSummary.activeReferrals}
                    </p>
                </div>

                <div className="summary-item">
                    <p className="summary-label">
                        Total Ref. Earnings
                    </p>
                    <p className="summary-value">
                        {apiData.serviceSummary.totalRefEarnings}
                    </p>
                </div>
            </div>
        </section>






        <section className="share-section" aria-label="Share referral">
            <h2 className="share-title">Refer friends and earn more</h2>

        <div className="share-grid">
            <div className="share-item">
                <label className="share-label">Your Referral Link</label>

                <div className="share-input-row">
                    <input type="text" readOnly  value={apiData.referral.link}
                    className="share-input"
                    />

                    <button type="button" className="copy-btn" onClick={copyLink}>
                    Copy
                    </button>
                </div>
            </div>
                
            <div className="share-item">
                <label className="share-label">Your Referral Code</label>

                <div className="share-input-row">
                    <input type="text" readOnly value={apiData.referral.code} className="share-input"
                    />

                    <button type="button" className="copy-btn" onClick={copyCode}>
                    Copy
                    </button>
                </div>
            </div>
        </div>
        </section>



        <section className="referrals-section">
            <div className="referrals-top">
            <h2 className="referrals-title">
                All referrals
            </h2>
            </div>

            <div className="referrals-controls">
                
                <label className="sort-label"> Search
                <input
                type="search"
                placeholder="Name or service…"
                className="search-input"
                value={search}
                onChange={e => {
                    setSearch(e.target.value)
                    setCurrentPage(1)
                }}
                aria-label="Search referrals"
                />

                </label>

                <label className="sort-label">
                Sort by date

                <select
                    className="sort-select"
                    value={sort}
                    onChange={e => {
                    setSort(e.target.value)
                    setCurrentPage(1)
                    }}
                >
                    <option value="desc">Newest first</option>
                    <option value="asc">Oldest first</option>
                </select>
                </label>
            </div>
            
            <table className="referrals-table">
            <thead>
            <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
            </tr>
        </thead>

        <tbody>
        {currentReferrals.length === 0 ? (
            <tr>
            <td colSpan="4">No matching entries</td>
            </tr>
        ) : (
            currentReferrals.map(item => (
            <tr
                key={item.id}
                onClick={() => navigate(`/referral/${item.id}`)}
            >
                <td>{item.name}</td>

                <td>{item.serviceName}</td>

                <td>{item.date.replaceAll('-', '/')}</td>

                <td className="profit-cell">
                {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                    maximumFractionDigits: 0,
                }).format(item.profit)}
                </td>
            </tr>
            ))
        )}
        </tbody>
    </table>

    <div className="table-footer">
        <p className="entries-text">
            Showing {startIndex + 1}–
            {Math.min(
            currentPage * itemsPerPage,
            referrals.length,
        )}{' '}
        of {referrals.length} entries
         </p>

        <div className="pagination-container">
        <button
            onClick={() => setCurrentPage(prev => prev - 1)}
            disabled={currentPage === 1}
        >
            Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
            <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={
                currentPage === index + 1
                ? 'active-page'
                : ''
         }
        >
            {index + 1}
            </button>
        ))}

        <button
            onClick={() => setCurrentPage(prev => prev + 1)}
            disabled={currentPage === totalPages}
        >
        Next
        </button>
        </div>
        </div>
    </section>


      </div>

      <Footer />
    </>
  )
}

export default Dashboard