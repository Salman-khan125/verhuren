import React from 'react'
import GlobalCustomer from '../../list-your-property/list-property-globalCustomer/list-property-globalCustomer'
import QualityBooking from '../../list-your-property/list-property-quality-booking/list-booking-quality-booking'
import FinanceControl from '../../list-your-property/list-property-finance-control/list-property-finance-control'
import ManageServices from '../../list-your-property/list-property-manage-services/list-property-manage-services'
import MeetPatricia from '../../list-your-property/list-your-property-meet-patricia/list-your-property-meet-patricia'
import QuestionAnswer from '../../list-your-property/list-property-question-answer/list-property-question-answer'
import PartnerHeader from './partner-header'
import Footer from '../../list-your-property/list-your-property-footer/list-your-property-footer'

export default function PartnerHome() {
  return (
    <>
    <PartnerHeader/>
    <GlobalCustomer/>
    <QualityBooking/>
    <FinanceControl/>
    <ManageServices/>
    <MeetPatricia/>
    <QuestionAnswer/>
    <Footer componentName='partnerSection' />
    
    </>
  )
}
