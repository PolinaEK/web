import { useState, useEffect } from 'react'
import './App.css'

const YandexMap = () => {
  return (
    <div className="map-container">
      <iframe 
        src="https://yandex.ru/map-widget/v1/?ll=37.608391%2C55.762875&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1NjcyMzQ2NRI-0KDQvtGB0YHQuNGPLCDQnNC-0YHQutCy0LAsINCi0LLQtdGA0YHQutCw0Y8g0YPQu9C40YbQsCwgMTDRgTEiCg3-bhZCFTANX0I%2C&z=16.9"
        width="100%" 
        height="400" 
        frameBorder="0"
        title="Карта салона красоты ELEGANT"
        allowFullScreen
      ></iframe>
    </div>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [selectedService, setSelectedService] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showPromoDetails, setShowPromoDetails] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    { id: 1, name: 'Женская стрижка', price: 1500, duration: '1 час', category: 'hair' },
    { id: 2, name: 'Мужская стрижка', price: 800, duration: '45 мин', category: 'hair' },
    { id: 3, name: 'Окрашивание', price: 2500, duration: '2 часа', category: 'hair' },
    { id: 4, name: 'Маникюр', price: 1200, duration: '1 час', category: 'nails' },
    { id: 5, name: 'Педикюр', price: 1500, duration: '1 час', category: 'nails' },
    { id: 6, name: 'Макияж', price: 2000, duration: '1 час', category: 'makeup' },
    { id: 7, name: 'Уход за кожей', price: 3000, duration: '1.5 часа', category: 'skincare' },
    { id: 8, name: 'Лазерная эпиляция', price: 999, duration: '30 мин', category: 'epilation', promo: true }
  ]

  const promotions = [
    { 
      id: 1, 
      title: 'Лазерная эпиляция -50%', 
      description: '100% результат и качество, рассрочка 0%',
      details: {
        title: 'Условия акции "Лазерная эпиляция -50%"',
        conditions: [
          'Акция действует для новых клиентов при первом посещении',
          'Скидка 50% предоставляется на первую процедуру',
          'Минимальная зона для эпиляции - лобковая зона для женщин',
          'Рассрочка 0% на курс из 6 процедур',
          'Запись по предварительной записи за 3 дня',
          'Акция не суммируется с другими предложениями'
        ],
        price: '999 руб',
        originalPrice: '1998 руб'
      },
      discount: '50%'
    },
    { 
      id: 2, 
      title: 'Комплекс "Уход + макияж"', 
      price: '4000', 
      oldPrice: '5000',
      description: 'Полный уход и вечерний макияж',
      details: {
        title: 'Условия комплекса "Уход + макияж"',
        conditions: [
          'В комплекс входит: чистка лица, увлажняющая маска, профессиональный макияж',
          'Продолжительность процедуры: 2.5 часа',
          'Используются профессиональные средства премиум-класса',
          'Возможность коррекции макияжа в течение дня',
          'Предварительная запись за 5 дней'
        ]
      }
    },
    { 
      id: 3, 
      title: 'День рождения', 
      description: 'Имениннику скидка 25%',
      details: {
        title: 'Условия акции "День рождения"',
        conditions: [
          'Скидка 25% действует в течение 7 дней до и после дня рождения',
          'Предоставляется при предъявлении документа',
          'Действует на все услуги салона',
          'Можно комбинировать с услугой для друга'
        ]
      },
      discount: '25%'
    }
  ]

  const masters = [
    { id: 1, name: 'Анна Иванова', specialty: 'Стилист-парикмахер', experience: '8 лет' },
    { id: 2, name: 'Мария Петрова', specialty: 'Визажист', experience: '6 лет' },
    { id: 3, name: 'Елена Сидорова', specialty: 'Мастер ногтевого сервиса', experience: '7 лет' }
  ]

  const contacts = {
    phone: '+7 (495) 123-45-67',
    address: 'Москва, ул. Тверская, д. 10',
    hours: 'Ежедневно 9:00 - 21:00',
    email: 'info@elegant-salon.ru'
  }

  const handleCall = () => {
    window.open(`tel:${contacts.phone}`)
  }

  const handleOpenMaps = () => {
    window.open('https://yandex.ru/maps/?text=Москва, ул. Тверская, д. 10')
  }

  const handleEmail = () => {
    window.open(`mailto:${contacts.email}`)
  }

  const handleBookService = (serviceName) => {
    setActiveTab('contacts')
    setTimeout(() => {
      alert(`Запись на услугу "${serviceName}"! Позвоните нам для уточнения времени.`)
    }, 500)
  }

  const togglePromoDetails = (promoId) => {
    setShowPromoDetails(showPromoDetails === promoId ? null : promoId)
  }

  return (
    <div className="app">
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo" onClick={() => setActiveTab('home')}>
            <h1>ELEGANT</h1>
            <span>Beauty Salon</span>
          </div>
          
          <nav className="desktop-nav">
            <button 
              className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              Главная
            </button>
            <button 
              className={`nav-btn ${activeTab === 'services' ? 'active' : ''}`}
              onClick={() => setActiveTab('services')}
            >
              Услуги
            </button>
            <button 
              className={`nav-btn ${activeTab === 'masters' ? 'active' : ''}`}
              onClick={() => setActiveTab('masters')}
            >
              Мастера
            </button>
            <button 
              className={`nav-btn ${activeTab === 'promotions' ? 'active' : ''}`}
              onClick={() => setActiveTab('promotions')}
            >
              Акции
            </button>
            <button 
              className={`nav-btn ${activeTab === 'contacts' ? 'active' : ''}`}
              onClick={() => setActiveTab('contacts')}
            >
              Контакты
            </button>
          </nav>

          <button className="header-cta" onClick={() => setActiveTab('contacts')}>
            Записаться
          </button>

          <button 
            className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav">
            <button onClick={() => { setActiveTab('home'); setMenuOpen(false); }}>Главная</button>
            <button onClick={() => { setActiveTab('services'); setMenuOpen(false); }}>Услуги</button>
            <button onClick={() => { setActiveTab('masters'); setMenuOpen(false); }}>Мастера</button>
            <button onClick={() => { setActiveTab('promotions'); setMenuOpen(false); }}>Акции</button>
            <button onClick={() => { setActiveTab('contacts'); setMenuOpen(false); }}>Контакты</button>
          </nav>
        )}
      </header>

      <main className="main-content">
        {activeTab === 'home' && (
          <section className="section">
            <div className="hero-with-flowers">
              <div className="hero-content">
                <h1>ПРЕОБРАЖАЕМ И ВДОХНОВЛЯЕМ</h1>
                <p>Профессиональный уход в сердце Москвы</p>
                <div className="hero-buttons">
                  <button className="cta-button primary" onClick={() => setActiveTab('services')}>
                    Выбрать услугу
                  </button>
                  <button className="cta-button secondary" onClick={() => setActiveTab('contacts')}>
                    Записаться
                  </button>
                </div>
              </div>
            </div>

            <div className="stats-section">
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">Довольных клиентов</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5+</div>
                <div className="stat-label">Лет опыта</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50+</div>
                <div className="stat-label">Видов услуг</div>
              </div>
            </div>

            <div className="features-grid">
              <div className="feature-card" onClick={() => setActiveTab('masters')}>
                <h3>Эксперты</h3>
                <p>Мастера с опытом от 5 лет</p>
                <div className="feature-overlay">
                  <h4>Наши эксперты</h4>
                  <p>Профессиональная команда мастеров с многолетним опытом работы в индустрии красоты.</p>
                  <button className="overlay-button">Подробнее о мастерах</button>
                </div>
              </div>
              <div className="feature-card" onClick={() => setActiveTab('services')}>
                <h3>Премиум</h3>
                <p>Качественные материалы</p>
                <div className="feature-overlay">
                  <h4>Премиум материалы</h4>
                  <p>Используем только профессиональную косметику премиум-класса мирового уровня.</p>
                  <button className="overlay-button">Смотреть услуги</button>
                </div>
              </div>
              <div className="feature-card">
                <h3>Результат</h3>
                <p>Гарантия качества</p>
                <div className="feature-overlay">
                  <h4>Гарантированный результат</h4>
                  <p>Мы гарантируем высокое качество всех услуг. Ваша удовлетворенность - наш главный приоритет.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'services' && (
          <section className="section">
            <h2 className="section-title">НАШИ УСЛУГИ</h2>
            <div className="services-grid">
              {services.map(service => (
                <div 
                  key={service.id} 
                  className={`service-card ${service.promo ? 'promo-service' : ''}`}
                >
                  {service.promo && <div className="service-badge">Акция</div>}
                  <div className="service-header">
                    <h3>{service.name}</h3>
                    <span className="service-price">{service.price} ₽</span>
                  </div>
                  <p className="service-duration">{service.duration}</p>
                  <button 
                    className="book-button"
                    onClick={() => handleBookService(service.name)}
                  >
                    Записаться
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'masters' && (
          <section className="section">
            <h2 className="section-title">НАШИ ЭКСПЕРТЫ</h2>
            <div className="masters-description">
              <p>Наша команда - это высококвалифицированные специалисты с опытом работы от 5 лет.</p>
            </div>
            <div className="masters-grid">
              {masters.map(master => (
                <div key={master.id} className="master-card">
                  <h3>{master.name}</h3>
                  <p className="master-specialty">{master.specialty}</p>
                  <p className="master-experience">Опыт: {master.experience}</p>
                  <button className="master-button" onClick={() => handleBookService(master.name)}>
                    Записаться
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'promotions' && (
          <section className="section">
            <h2 className="section-title">АКЦИИ И ПРЕДЛОЖЕНИЯ</h2>
            <div className="promotions-grid">
              {promotions.map(promo => (
                <div key={promo.id} className="promotion-card">
                  <div className="promo-badge"></div>
                  <h3>{promo.title}</h3>
                  <p className="promo-description">{promo.description}</p>
                  
                  {promo.discount && <div className="discount-tag">{promo.discount}</div>}
                  
                  {promo.details && promo.details.originalPrice && (
                    <div className="price-container">
                      <span className="old-price">{promo.details.originalPrice}</span>
                      <span className="promo-price">{promo.details.price}</span>
                    </div>
                  )}
                  
                  {promo.price && !promo.details?.originalPrice && (
                    <div className="price-container">
                      <span className="old-price">{promo.oldPrice} ₽</span>
                      <span className="promo-price">{promo.price} ₽</span>
                    </div>
                  )}

                  <button className="details-button" onClick={() => togglePromoDetails(promo.id)}>
                    {showPromoDetails === promo.id ? 'Скрыть условия' : 'Узнать условия'}
                  </button>

                  {showPromoDetails === promo.id && promo.details && (
                    <div className="promo-details">
                      <h4>{promo.details.title}</h4>
                      <ul>
                        {promo.details.conditions.map((condition, index) => (
                          <li key={index}>{condition}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'contacts' && (
          <section className="section">
            <h2 className="section-title">КОНТАКТЫ</h2>
            
            <div className="contacts-grid">
              <div className="contact-card">
                <h3>Телефон</h3>
                <p className="contact-info">{contacts.phone}</p>
                <button className="contact-button" onClick={handleCall}>
                  Позвонить
                </button>
              </div>
              
              <div className="contact-card">
                <h3>Адрес</h3>
                <p className="contact-info">{contacts.address}</p>
                <button className="contact-button" onClick={handleOpenMaps}>
                  Построить маршрут
                </button>
              </div>
              
              <div className="contact-card">
                <h3>Часы работы</h3>
                <p className="contact-info">{contacts.hours}</p>
                <button className="contact-button" onClick={handleCall}>
                  Уточнить время
                </button>
              </div>

              <div className="contact-card">
                <h3>Email</h3>
                <p className="contact-info">{contacts.email}</p>
                <button className="contact-button" onClick={handleEmail}>
                  Написать
                </button>
              </div>
            </div>
            
            <div className="map-section">
              <h3 className="map-title">Мы находимся здесь</h3>
              <YandexMap />
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>ELEGANT</h3>
            <p>Beauty Salon</p>
          </div>
          
          <div className="footer-section">
            <h4>Контакты</h4>
            <p>{contacts.phone}</p>
            <p>{contacts.address}</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 ELEGANT Beauty Salon</p>
        </div>
      </footer>
    </div>
  )
}

export default App