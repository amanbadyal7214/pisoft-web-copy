import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// Lazy load all page components
const Firstt = lazy(() => import("./components/Firstt"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Internship = lazy(() => import("./pages/internship"));
const SidebarDemo = lazy(() =>
  import("./components/Intern/ChoosenTechnology").then((m) => ({
    default: m.SidebarDemo,
  }))
);
const Gallery = lazy(() => import("./pages/Gallery"));
const ERPEducation = lazy(() => import("./pages/ERPEducation"));
const ERPFinance = lazy(() => import("./pages/ERPFinance"));
const ERPAutomobile = lazy(() => import("./pages/ERPAutomobile"));
const ERPMedHealth = lazy(() => import("./pages/ERPMed&Health"));
const ERPTourTravels = lazy(() => import("./pages/ERPTourTravels"));
const LoginUser = lazy(() => import("./pages/InternshipEnquiry"));
const LoginRegisterUser = lazy(() => import("./pages/Login&Register"));
const RegisterUser = lazy(() => import("./pages/Register"));
const WebApplication = lazy(() => import("./pages/WebApplication"));
const MobileApplication = lazy(() => import("./pages/MobileApplication"));
const Bolgs = lazy(() => import("./pages/Bolgs"));
const CareerWithUs = lazy(() => import("./pages/CareerWithUs"));
const CareerApply = lazy(() => import("./pages/CareerApply"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const Location = lazy(() => import("./pages/Location"));
const AllProjects = lazy(() => import("./pages/AllProjects"));
const ERPSolutions = lazy(() => import("./pages/ERPSolutions"));
const WebPortals = lazy(() => import("./pages/WebPortals"));
const FreeTraining = lazy(() => import("./pages/FreeTraining"));
const FreeTraining2 = lazy(() => import("./pages/FreeTraining2"));
const PageNotFound = lazy(() => import("./pages/NotFound"));
const RegistrationForm = lazy(() => import("./pages/ClientRegister"));
const TermsAndConditions = lazy(() => import("./pages/TandC"));
const PrivacyPolicy = lazy(() => import("./pages/Privacy"));
const TForm = lazy(() => import("./Tutorial/Tpages/Tform"));
const POPquiz = lazy(() => import("./Tutorial/Tpages/POPquiz"));
const DigitalMarketing = lazy(() => import("./pages/DigitalMarketing"));

// A simple loading fallback component
const Loader = () => (
  <div className="flex h-screen w-full items-center justify-center">
    <DotLottieReact
      src='https://lottie.host/4ce43db8-2aa2-4617-96f0-aad2bb51dc7b/0FITZztajf.lottie'
      loop
      autoplay
      className='h-20 w-20'
    />
  </div>
);

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Firstt />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/InternshipProgram" element={<Internship />} />
        <Route path="/free-training" element={<FreeTraining />} />
        <Route path="/FreeTraining" element={<FreeTraining />} />
        <Route path="/Free" element={<FreeTraining2 />} />
        <Route path="/ERPservices/Education" element={<ERPEducation />} />
        <Route path="/ERPservices/Finance" element={<ERPFinance />} />
        <Route path="/ERPservices/AutoMobile" element={<ERPAutomobile />} />
        <Route path="/ERPservices/Medical&Healthcare" element={<ERPMedHealth />} />
        <Route path="/ERPservices/TourTravels" element={<ERPTourTravels />} />
        <Route path="/Alltechnologies/:id/:name" element={<SidebarDemo />} />
        <Route path="/applyforInternship" element={<LoginUser />} />
        <Route path="/LoginRegisterUser" element={<LoginRegisterUser />} />
        <Route path="/RegisterUser" element={<RegisterUser />} />
        <Route path="/WebApplications" element={<WebApplication />} />
        <Route path="/DigitalMarketing" element={<DigitalMarketing />} />
        <Route path="/MobileApplications" element={<MobileApplication />} />
        <Route path="/ERPSolutions" element={<ERPSolutions />} />
        <Route path="/ERPservices" element={<ERPSolutions />} />
        <Route path="/ERPservices/Services" element={<ERPSolutions />} />
        <Route path="/erp-services" element={<ERPSolutions />} />
        <Route path="/WebPortals" element={<WebPortals />} />
        <Route path="/all-projects" element={<AllProjects />} />
        <Route path="/OurGallery" element={<Gallery />} />
        <Route path="/Blogs" element={<Bolgs />} />
        <Route path="/Location" element={<Location />} />
        <Route path="/T&C" element={<TermsAndConditions />} />
        <Route path="/Privacy-Policy" element={<PrivacyPolicy />} />
        {/* <Route path="/Tutorials" element={<Tutorial />} />
       <Route path="/Tutorials/:techId" element={<Ttechnology />} />
       <Route path="/Tquiz" element={<TQuiz />} />
       <Route path="/Compiler/:techId" element={<CompilerPage />} />  
       <Route path="/TAuth" element={<TAuth />} /> */}
       <Route path="/POP" element={<TForm />} />
       <Route path="/POPQuiz" element={<POPquiz />} /> 
       
       
    
        <Route
          path="/blogs/:technologySlug/:blogId"
          element={<BlogDetail />}
        />
        <Route path="/CareerWithUs" element={<CareerWithUs />} />
        <Route path="/applyforCareer" element={<CareerApply />} />
        <Route path="/ClientRegister" element={<RegistrationForm />} />
        <Route path="/clientRegister" element={<RegistrationForm />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
}

export default App;