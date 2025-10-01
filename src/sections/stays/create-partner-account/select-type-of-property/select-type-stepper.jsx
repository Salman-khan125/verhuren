"use client"
import React, { forwardRef, useImperativeHandle } from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const steps=[
  {item:'Basic info',pageName:'/select-type-of-property'},
  {item:'Layout & Pricing',pageName:'register/stepper-policies'},
  {item:'Facilities & Services',pageName:'register/stepper-policies'},
  {item:'Amenties',pageName:'register/stepper-policies'},
  {item:'Photos',pageName:'register/stepper-policies'},
  {item:'Policies',pageName:'register/stepper-policies'},
  {item:'Payment',pageName:'register/stepper-policies'},
]

export default function HorizontalNonLinearStepper({ParentActivePage,childRef}) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState({});

  React.useEffect(() => {
    childRef.current = handleNext
  }, [activeStep])
  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleNext = () => {
   
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has been completed
          steps.findIndex((step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
    ParentActivePage(newActiveStep)
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step) => () => {
    setActiveStep(step);
    ParentActivePage(step)
  };

  

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper nonLinear activeStep={activeStep}>
        {steps.map((label, index) => (
          <Step key={label.item} completed={completed[index]}>
            <StepButton color="inherit" onClick={handleStep(index)}>
              {label.item}
            </StepButton>
          </Step>
        ))}
      </Stepper>
      <div>
        {allStepsCompleted() ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            
          </React.Fragment>
        )}
      </div>
    </Box>
  );
}
