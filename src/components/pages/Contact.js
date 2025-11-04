import React, { useState } from 'react';
import {
  Mail, Phone, MapPin, Send, User, MessageSquare,
  Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setSubmitStatus(null);

  try {
    const response = await fetch('http://localhost:1337/api/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: formData }),
    });

    if (!response.ok) {
      throw new Error('Échec de l\'envoi');
    }

    setSubmitStatus('success');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  } catch (error) {
    console.error("Erreur lors de l'envoi:", error);
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="contact-container">
      <div className="contact-wrapper">
        <div className="contact-inner">
          
          {/* Header */}
          <div className="contact-header animate-fade-in">
            <div className="contact-header-icon">
            </div>
            <h1 className="contact-title">Contactez-nous</h1>
            <p className="contact-subtitle">
              Vous avez une question sur nos véhicules ? Notre équipe d'experts est là pour vous accompagner dans votre projet automobile.
            </p>
          </div>

          {/* Bloc coordonnées */}
          <div className="contact-card" style={{ marginBottom: '2rem' }}>
            <h2 className="contact-info-title">Nos coordonnées</h2>
            <div className="space-y-6">
              <div className="contact-info-item address">
                <div className="contact-info-icon blue">
                  <MapPin className="icon" />
                </div>
                <div className="contact-info-content">
                  <h3>Adresse</h3>
                  <p> 8 Imp. des Broderies <br />78310 Coignières, France</p>
                </div>
              </div>

              <div className="contact-info-item phone">
                <div className="contact-info-icon green">
                  <Phone className="icon" />
                </div>
                <div className="contact-info-content">
                  <h3>Téléphone</h3>
                  <p><a href="tel:+33123456789">+33 6 69 99 48 66</a></p>
                </div>
              </div>

              <div className="contact-info-item email">
                <div className="contact-info-icon purple">
                  <Mail className="icon" />
                </div>
                <div className="contact-info-content">
                  <h3>Email</h3>
                  <p><a href="mailto:contact@wi-motors.com">wimotors.automobile@gmail.com</a></p>
                </div>
              </div>
            </div>
          </div>

          {/* Bloc horaires */}
          <div className="contact-card">
            <h3 className="contact-hours-title">
              <Clock className="icon" />
              Horaires d'ouverture
            </h3>
            <div className="contact-hours-list">
              <div className="contact-hours-item">
                <span className="day">Lundi - Samedi</span>
                <span className="time open">9h00 - 18h00</span>
              </div>
              <div className="contact-hours-item">
                <span className="day">Dimanche</span>
                <span className="time closed">Fermé</span>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="contact-card contact-form-card">
            <h2 className="contact-form-title">Envoyez-nous un message</h2>

            {submitStatus === 'success' && (
              <div className="status-message success">
                <CheckCircle className="icon" />
                <p>Votre message a été envoyé avec succès ! Nous vous répondrons bientôt.</p>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="status-message error">
                <AlertCircle className="icon" />
                <p>Une erreur s'est produite. Veuillez réessayer.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="form-group">
                <label htmlFor="name" className="form-label">Nom complet *</label>
                <div className="form-input-wrapper">
                  <User className="form-input-icon" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Votre nom complet"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email *</label>
                <div className="form-input-wrapper">
                  <Mail className="form-input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">Téléphone</label>
                <div className="form-input-wrapper">
                  <Phone className="form-input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Votre numéro de téléphone"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Sujet *</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="Demande d'information">Demande d'information</option>
                  <option value="Essai véhicule">Essai véhicule</option>
                  <option value="Financement">Financement</option>
                  <option value="Service après-vente">Service après-vente</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message *</label>
                <div className="form-input-wrapper">
                  <MessageSquare className="form-textarea-icon" />
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>
              </div>

              <div>
                <button type="submit" disabled={isSubmitting} className="submit-button">
                  {isSubmitting ? (
                    <>
                      <div className="loading-spinner"></div>
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="icon" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
