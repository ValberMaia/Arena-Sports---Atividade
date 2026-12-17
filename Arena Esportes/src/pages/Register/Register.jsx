import { useOutletContext } from 'react-router-dom';
import Footer from '../../components/layout/Footer';
import RegisterIntro from '../../components/register/RegisterIntro';
import RegisterForm from '../../components/register/RegisterForm';
import Breadcrumb from '../../components/common/Breadcrumb';
import './Register.css';

const Register = () => {
  const { footerConfig } = useOutletContext();

  return (
    <div className="register-page">
      <div className="register-breadcrumb">
        <Breadcrumb />
      </div>

      <main className="register-container">
        <div className="register-left">
          <RegisterIntro />
        </div>

        <div className="register-right">
          <RegisterForm />
        </div>
      </main>

      <Footer {...footerConfig} />
    </div>
  );
};

export default Register;
