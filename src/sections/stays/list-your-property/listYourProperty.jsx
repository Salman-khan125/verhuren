import React from 'react'
import ListPropertyHeaderMain from '../list-your-property/list-property-header/list-property-header'
import GlobarCustomer from '../list-your-property/list-property-globalCustomer/list-property-globalCustomer'
import QualityBooking from '../list-your-property/list-property-quality-booking/list-booking-quality-booking'
import FinanceControl from '../list-your-property/list-property-finance-control/list-property-finance-control'
import ManageServices from '../list-your-property/list-property-manage-services/list-property-manage-services'
import MeetPatricia from '../list-your-property/list-your-property-meet-patricia/list-your-property-meet-patricia'
import QuestionAnswer from '../list-your-property/list-property-question-answer/list-property-question-answer'
import Footer from '../list-your-property/list-your-property-footer/list-your-property-footer'
const ListYourProperty = () => {
  return (
    <>
    <div >
    <ListPropertyHeaderMain/>
    <GlobarCustomer/>
    <QualityBooking/>
    <FinanceControl/>
    <ManageServices/>
    <MeetPatricia/>
    <QuestionAnswer/>
    <Footer componentName='listProperty'/>

    </div>
    </>
  )
}

export default ListYourProperty