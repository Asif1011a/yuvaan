import React from 'react';

const StepsBar = ({ steps, currentStep, completedSteps, onStepChange }) => {
  return (
    <div className="steps-bar">
      {steps.map((step) => (
        <div
          key={step.id}
          className={`step ${currentStep === step.id ? 'active' : ''} ${
            completedSteps.includes(step.id) ? 'done' : ''
          }`}
          onClick={() => onStepChange(step.id)}
        >
          <span className="step-num">{step.id + 1}</span>
          {step.label}
        </div>
      ))}
    </div>
  );
};

export default StepsBar;
