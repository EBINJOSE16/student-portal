import { Col, Container, Row, Image } from "react-bootstrap";
import logo from "../assets/slides/logo.png";
import './Sidebar.css'
import {
    House,
    FileText,
    GraphUp,
    CheckCircle,
    Clipboard,
    Book,
    BoxArrowRight,
} from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
    const navigate = useNavigate();
    
        
    return (
        <>
            <div className="sidebar">
                <div className="logo-detail d-flex align-items-center">
                    <Image src={logo} className="logo" />
                    <h3 className="text-logo">RV COLLEGE</h3>
                </div>

                <div className="menu">
                    <div className="menu-item active">
                        <House className="icon" />
                        <span>Dashboard</span>
                    </div>

                    <div className="menu-item">
                        <FileText className="icon" />
                        <span>Student Documents</span>
                    </div>

                    <div className="menu-item" onClick={()=>navigate('/academic')}>
                        <GraphUp className="icon" />
                        <span>Academic Progress</span>
                    </div>

                    <div className="menu-item" onClick={()=>navigate('/profile')}>
                        <CheckCircle className="icon" />
                        <span>Profile</span>
                    </div>

                    <div className="menu-item">
                        <Clipboard className="icon" />
                        <span>Exams</span>
                    </div>

                    <div className="menu-item">
                        <Book className="icon" />
                        <span>Library</span>
                    </div>

                    <div className="menu-item logout">
                        <BoxArrowRight className="icon" />
                        <span onClick={()=>navigate('/')}>Logout</span>
                    </div>
                </div>

            </div>
            
        </>
    );
};

export default Sidebar;