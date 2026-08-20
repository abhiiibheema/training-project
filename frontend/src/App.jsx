import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    age: 30,
    gender: 'Male',
    bmi: 25.0,
    smoker: 'No',
    diabetes: 0,
    hypertension: 0,
    heart_disease: 0,
    asthma: 0,
    physical_activity_level: 'Medium',
    daily_steps: 8000,
    sleep_hours: 7.5,
    stress_level: 5,
    doctor_visits_per_year: 2,
    hospital_admissions: 0,
    medication_count: 1,
    insurance_type: 'Private',
    insurance_coverage_pct: 80,
    city_type: 'Urban',
    previous_year_cost: 1200.5
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let parsedValue = value;
    
    if (type === 'number') {
      parsedValue = value === '' ? '' : Number(value);
    }
    
    setFormData(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setPrediction(data.annual_medical_cost);
      } else {
        console.error('Prediction failed', data);
        alert('Prediction failed. Please check console for details.');
      }
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="header-section">
        <h1>Medical Cost Predictor</h1>
        <p className="subtitle">AI-driven analysis for annual medical expenses</p>
      </div>

      <div className="form-section">
        <form className="form-grid" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label>BMI</label>
            <input type="number" step="0.1" name="bmi" value={formData.bmi} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Smoker</label>
            <select name="smoker" value={formData.smoker} onChange={handleChange}>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>

          <div className="form-group">
            <label>Diabetes (0 or 1)</label>
            <input type="number" name="diabetes" min="0" max="1" value={formData.diabetes} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Hypertension (0 or 1)</label>
            <input type="number" name="hypertension" min="0" max="1" value={formData.hypertension} onChange={handleChange} />
          </div>
          
          <div className="form-group">
            <label>Heart Disease (0 or 1)</label>
            <input type="number" name="heart_disease" min="0" max="1" value={formData.heart_disease} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Asthma (0 or 1)</label>
            <input type="number" name="asthma" min="0" max="1" value={formData.asthma} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Physical Activity</label>
            <select name="physical_activity_level" value={formData.physical_activity_level} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label>Daily Steps</label>
            <input type="number" name="daily_steps" value={formData.daily_steps} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Sleep Hours</label>
            <input type="number" step="0.1" name="sleep_hours" value={formData.sleep_hours} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Stress Level (1-10)</label>
            <input type="number" min="1" max="10" name="stress_level" value={formData.stress_level} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Doctor Visits/Year</label>
            <input type="number" name="doctor_visits_per_year" value={formData.doctor_visits_per_year} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Hospital Admissions</label>
            <input type="number" name="hospital_admissions" value={formData.hospital_admissions} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Medication Count</label>
            <input type="number" name="medication_count" value={formData.medication_count} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Insurance Type</label>
            <select name="insurance_type" value={formData.insurance_type} onChange={handleChange}>
              <option value="Private">Private</option>
              <option value="Government">Government</option>
              <option value="None">None</option>
            </select>
          </div>

          <div className="form-group">
            <label>Coverage %</label>
            <input type="number" name="insurance_coverage_pct" value={formData.insurance_coverage_pct} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>City Type</label>
            <select name="city_type" value={formData.city_type} onChange={handleChange}>
              <option value="Urban">Urban</option>
              <option value="Semi-Urban">Semi-Urban</option>
              <option value="Rural">Rural</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Previous Year Cost</label>
            <input type="number" step="0.01" name="previous_year_cost" value={formData.previous_year_cost} onChange={handleChange} />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Predicting...' : 'Predict Cost'}
          </button>
        </form>
      </div>

      <div className="results-section">
        {prediction !== null ? (
          <div className="prediction-card">
            <div className="prediction-title">Estimated Annual Cost</div>
            <div className="prediction-value">
              ${prediction.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
        ) : (
          <div className="prediction-card">
            <div className="prediction-title" style={{ color: 'var(--text-secondary)' }}>
              Fill out the form to get a prediction
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
