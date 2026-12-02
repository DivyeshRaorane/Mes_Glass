import { Route,Routes } from 'react-router'
import './App.css'
import LoginPage from './pages/login/ui/login'
import Layout from './component/layout'
import Dashboard from './component/dashboard'
import UnderDevelopment from './component/underDevelopment'
import PreformEntry from './pages/preform/ui/preformEntry'
import CoreSinterEntry from './pages/Sinter/ui/sinterEntry'
import SoakingEntryForm from './pages/soaking/ui/soakingEntry'
import DrawProductionModule from './pages/drawProduction/ui/drawProductionModule'
import DeviationEntryForm from './pages/devitionEntry/ui/devitionEntry'
import NitrogenConsumptionForm from './pages/preformDashboard/ui/checkPreformDash'
import ChangeOverEntry from './pages/changeOver/ui/changeOverEntry'
import AllocationSystem from './pages/productionEntry/ui/allocationSystem'
import DepositionControl from './pages/deposition/ui/deposition'
import HoldList from './pages/holdList/ui/holdList'
import PreformAllocation from './pages/performAllcation/ui/preformAllocation'
import PreformJoin from './pages/frmPerfoJoining/ui/frmPerfoJining'
import PreformJoining from './pages/preformJoining/ui/preformJoining'
import AssemblyPanel from './pages/assemblyPreparation/ui/assemblyPreparation'
import SOCDeposition from './pages/SOCDeposition/ui/socDeposition'
import SOCSoaking from './pages/socSoaking/ui/socSoaking'
import StretchingEntry from './pages/strechingDiameter/ui/strechingDiameter'
import SOCPreconeEntry from './pages/socPreconeEntry/ui/socPreconeEntry'
import ConePreparation from './pages/conePreparation/ui/conePreparation'
import FelconEntry from './pages/felconEntry/ui/felconEntry'
import Rework from './pages/rework/ui/rework'
import TubeInstallationPortal from './pages/tubeInstallation/ui/tubeInstallation'
import TopHandlePreparation from './pages/topHandlePreparation/ui/topHandlePreparartion'
import ChlorineTonerEntry from './pages/chlorineTonerEntry/ui/chlorineTonerEntry'
import SinteringTempEntry from './pages/sinterTempProfile/ui/sinterTempProfile'
import AcidChargingEntry from './pages/chargingRecord/ui/chargingRecord'
import SocDepositionRootCause from './pages/socDepositionRootCause/ui/socDepositionRootCause'
import TopPlateChangeEntry from './pages/topPlateChange/ui/topPlateChange'

function App() {
 

  return (
    <>
      <Routes>
        <Route path='/' element={<LoginPage/>}/>
        <Route element={<Layout/>}>
        <Route path='dashboard' element={<Dashboard/>}/>
        <Route path='underdevelopment' element={<UnderDevelopment/>}/>
        <Route path='core/preformentry' element={<PreformEntry/>}/>
        <Route path='core/sinterentry' element={<CoreSinterEntry/>}/>
        <Route path='core/soakingentry' element={<SoakingEntryForm/>}/>
        <Route path='core/drawproduction' element={<DrawProductionModule/>}/>
        <Route path='core/deviationentry' element={<DeviationEntryForm/>}/>
        <Route path='core/nitrogencunsumption' element={<NitrogenConsumptionForm/>}/>
        <Route path='core/changeoverentry' element={<ChangeOverEntry/>}/>
        <Route path='soc/allocation' element={<AllocationSystem/>}/>
        <Route path='soc/deposition' element={<DepositionControl/>}/>
        <Route path='soc/holdlist' element={<HoldList/>}/>
        <Route path='soc/preformallocation' element={<PreformAllocation/>}/>
        <Route path='soc/preformjoin' element={<PreformJoin/>}/>
        <Route path='soc/preformjoining' element={<PreformJoining/>}/>
        <Route path='soc/assemblypreparation' element={<AssemblyPanel/>}/>
        <Route path='soc/socdeposition' element={<SOCDeposition/>}/>
        <Route path='soc/socsoaking' element={<SOCSoaking/>}/>
        <Route path='soc/streching' element={<StretchingEntry/>}/>
        <Route path='soc/socpreconeentry' element={<SOCPreconeEntry/>}/>
        <Route path='soc/coneoreparation' element={<ConePreparation/>}/>
        <Route path='soc/felconentry' element={<FelconEntry/>}/>
        <Route path='soc/rework' element={<Rework/>}/>
        <Route path='soc/tubeinstallation' element={<TubeInstallationPortal/>}/>
        <Route path='soc/tophandlepre' element={<TopHandlePreparation/>}/>
        <Route path='soc/chlorinetonerentry' element={<ChlorineTonerEntry/>}/>
        <Route path='soc/sintertempentry' element={<SinteringTempEntry/>}/>
        <Route path='soc/chargingrecordentry' element={<AcidChargingEntry/>}/>
        <Route path='soc/depositonrootcause' element={<SocDepositionRootCause/>}/>
        <Route path='soc/topplatechangeentry' element={<TopPlateChangeEntry/>}/>
        </Route>

      </Routes>
    </>
  )
}

export default App
