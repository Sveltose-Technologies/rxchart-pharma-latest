// import React, { useState, useEffect, useRef } from "react";
// import {
//   Card,
//   CardBody,
//   Table,
//   Spinner,
//   Row,
//   Col,
//   Container,
//   Button,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Input,
//   Badge,
// } from "reactstrap";
// import { MessageSquare, Eye, Send } from "react-feather";
// import axiosConfig from "../../../axiosConfig";
// import swal from "sweetalert";

// const TicketHistory = () => {
//   const [ticketList, setTicketList] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [chatModal, setChatModal] = useState(false);
//   const [viewModal, setViewModal] = useState(false);
//   const [selectedTicket, setSelectedTicket] = useState(null);

//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [chatLoading, setChatLoading] = useState(false);
//   const chatEndRef = useRef(null);

//   // --- 1. DYNAMIC PHARMA ID (LocalStorage से userData के अंदर से) ---
//   const getPharmaId = () => {
//     const rawData = localStorage.getItem("userData");
//     if (rawData) {
//       try {
//         const parsed = JSON.parse(rawData);
//         return parsed._id;
//       } catch (e) {
//         return null;
//       }
//     }
//     return null;
//   };

//   const pharmaId = getPharmaId();

//   const scrollToBottom = () => {
//     if (chatEndRef.current)
//       chatEndRef.current.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     if (pharmaId) {
//       console.log("🆔 Pharma ID Detected:", pharmaId);
//       fetchPharmaTickets();
//     } else {
//       console.error("⚠️ No Pharma ID found in userData");
//     }
//   }, [pharmaId]);

//   // --- 2. API: FETCH ALL TICKETS ---
//   const fetchPharmaTickets = async () => {
//     setLoading(true);
//     const url = `/pharma-ticket/ticket-get-by-pharma/${pharmaId}`;
//     console.log("📡 1. [GET] Calling Tickets API:", url);

//     try {
//       const res = await axiosConfig.get(url);
//       console.log("✅ 2. [RESPONSE] Tickets Data:", res.data);
//       setTicketList(res.data?.data || []);
//     } catch (err) {
//       console.error("❌ Ticket API Error:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // --- 3. API: FETCH CHAT MESSAGES ---
//   const fetchChats = async (ticketId) => {
//     setChatLoading(true);
//     const url = `/pharma-conversation/get-by-pharma/${pharmaId}`;
//     console.log("🔍 3. [GET] Calling Chat API:", url);

//     try {
//       const res = await axiosConfig.get(url);
//       console.log("📥 4. [RESPONSE] Full Chat Data:", res.data);

//       const allConvs = res.data.data || [];
//       // Matching Ticket ID
//       const currentChat = allConvs.find(
//         (c) =>
//           c._id === ticketId ||
//           c.ticketId?._id === ticketId ||
//           c.ticketId === ticketId,
//       );

//       if (currentChat) {
//         console.log("🎯 5. Match Found! Messages:", currentChat.messages);
//         setMessages(currentChat.messages || []);
//       } else {
//         console.log("⚠️ 5. No Matching Chat Found for this ticket");
//         setMessages([]);
//       }
//       setTimeout(scrollToBottom, 100);
//     } catch (err) {
//       console.error("❌ Chat API Error:", err);
//     } finally {
//       setChatLoading(false);
//     }
//   };

//   // --- 4. API: SEND MESSAGE (POST) ---
//   const handleSendMessage = async (e) => {
//     e.preventDefault();
//     if (!newMessage.trim() || !selectedTicket) return;

//     const payload = {
//       pharmaId: pharmaId,
//       adminId:
//         selectedTicket.adminId?._id ||
//         selectedTicket.adminId ||
//         "6912d3eb9d6774fee5440d96",
//       ticketId: selectedTicket._id,
//       senderType: "pharma",
//       message: newMessage,
//     };

//     console.log("📤 6. [POST] Sending Message Payload:", payload);

//     try {
//       const res = await axiosConfig.post("/pharma-conversation/send", payload);
//       console.log("🚀 7. [RESPONSE] Send Message Success:", res.data);
//       setNewMessage("");
//       fetchChats(selectedTicket._id); // Refresh chat
//     } catch (err) {
//       console.error("❌ Send Message Error:", err);
//     }
//   };

//   const handleOpenChat = (ticket) => {
//     setSelectedTicket(ticket);
//     setChatModal(true);
//     fetchChats(ticket._id);
//   };

//   return (
//     <Container fluid className="mt-4 text-dark">
//       <Row className="mb-3">
//         <Col>
//           <h3 className="font-weight-bold">Pharma Ticket History</h3>
//         </Col>
//       </Row>

//       <Card className="border-0 shadow-sm mt-3">
//         <CardBody className="p-0">
//           <div className="table-responsive">
//             <Table hover className="text-center align-middle m-0 text-dark">
//               <thead className="bg-light">
//                 <tr>
//                   <th>S.No</th>
//                   <th>Ticket ID</th>
//                   <th className="text-left">Concern/Title</th>
//                   {/* Priority Column Removed */}
//                   <th>Status</th>
//                   <th>Chat</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {loading ? (
//                   <tr>
//                     <td colSpan="6" className="py-5">
//                       <Spinner color="primary" />
//                     </td>
//                   </tr>
//                 ) : ticketList.length > 0 ? (
//                   ticketList.map((ticket, index) => (
//                     <tr key={ticket._id} className="border-bottom">
//                       <td>{index + 1}</td>
//                       <td className="font-weight-bold">
//                         {ticket._id
//                           ?.substring(ticket._id.length - 8)
//                           .toUpperCase()}
//                       </td>
//                       <td className="text-left">
//                         {ticket.ticketTitle ||
//                           ticket.concernName ||
//                           "Pharma Support"}
//                       </td>
//                       <td>
//                         <Badge
//                           pill
//                           color={
//                             ticket.status === "Open" ? "success" : "secondary"
//                           }
//                         >
//                           {ticket.status}
//                         </Badge>
//                       </td>
//                       <td>
//                         <Button
//                           color="link"
//                           className="p-0"
//                           onClick={() => handleOpenChat(ticket)}
//                         >
//                           <MessageSquare size={20} className="text-primary" />
//                         </Button>
//                       </td>
//                       <td>
//                         <Button
//                           color="link"
//                           className="p-0"
//                           onClick={() => {
//                             setSelectedTicket(ticket);
//                             setViewModal(true);
//                           }}
//                         >
//                           <Eye size={20} className="text-success" />
//                         </Button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="6" className="py-5 text-muted">
//                       No tickets found.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </Table>
//           </div>
//         </CardBody>
//       </Card>

//       {/* CHAT MODAL */}
//       <Modal
//         isOpen={chatModal}
//         toggle={() => setChatModal(false)}
//         centered
//         size="md"
//       >
//         <ModalHeader toggle={() => setChatModal(false)}>
//           Pharma Conversation
//         </ModalHeader>
//         <ModalBody className="p-0 bg-light">
//           <div style={{ height: "400px", overflowY: "auto", padding: "15px" }}>
//             {chatLoading ? (
//               <div className="text-center mt-5">
//                 <Spinner size="sm" />
//               </div>
//             ) : messages.length > 0 ? (
//               messages.map((m, i) => (
//                 <div
//                   key={i}
//                   className={`d-flex mb-2 ${m.senderType === "pharma" ? "justify-content-end" : "justify-content-start"}`}
//                 >
//                   <div
//                     className={`p-2 rounded shadow-sm ${m.senderType === "pharma" ? "bg-primary text-white" : "bg-white text-dark"}`}
//                     style={{ maxWidth: "80%", fontSize: "14px" }}
//                   >
//                     {m.message}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="text-center text-muted mt-5">
//                 No messages yet.
//               </div>
//             )}
//             <div ref={chatEndRef} />
//           </div>
//           <div className="p-3 bg-white border-top">
//             <form onSubmit={handleSendMessage} className="d-flex">
//               <Input
//                 placeholder="Type your message..."
//                 value={newMessage}
//                 onChange={(e) => setNewMessage(e.target.value)}
//               />
//               <Button color="primary" className="ml-2" type="submit">
//                 <Send size={18} />
//               </Button>
//             </form>
//           </div>
//         </ModalBody>
//       </Modal>

//       {/* VIEW MODAL */}
//       <Modal isOpen={viewModal} toggle={() => setViewModal(false)} centered>
//         <ModalHeader toggle={() => setViewModal(false)}>
//           Ticket Details
//         </ModalHeader>
//         <ModalBody>
//           {selectedTicket && (
//             <div className="p-2">
//               <p>
//                 <strong>Ticket ID:</strong> {selectedTicket._id}
//               </p>
//               <p>
//                 <strong>Title:</strong>{" "}
//                 {selectedTicket.ticketTitle || selectedTicket.concernName}
//               </p>
//               <p>
//                 <strong>Description:</strong> {selectedTicket.description}
//               </p>
//               <p>
//                 <strong>Order ID:</strong> {selectedTicket.orderId || "N/A"}
//               </p>
//               <p>
//                 <strong>Status:</strong> {selectedTicket.status}
//               </p>
//               {selectedTicket.image && (
//                 <div>
//                   <strong>Attachment:</strong>
//                   <br />
//                   <img
//                     src={`https://node.rxchartsquare.com/${selectedTicket.image}`}
//                     alt="attachment"
//                     style={{
//                       maxWidth: "100%",
//                       marginTop: "10px",
//                       borderRadius: "5px",
//                     }}
//                   />
//                 </div>
//               )}
//             </div>
//           )}
//         </ModalBody>
//       </Modal>
//     </Container>
//   );
// };

// export default TicketHistory;

import React, { useState, useEffect, useRef } from "react";
import {
  Card,
  CardBody,
  Table,
  Spinner,
  Row,
  Col,
  Container,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Input,
  Badge,
} from "reactstrap";
import { MessageSquare, Eye, Send } from "react-feather";
import axiosConfig from "../../../axiosConfig";
import swal from "sweetalert";

const TicketHistory = () => {
  const [ticketList, setTicketList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [chatModal, setChatModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // --- 1. GET PHARMA DATA (ID और Name दोनों के लिए) ---
  const userData = JSON.parse(localStorage.getItem("userData"));
  const pharmaId = userData?._id;
  const pharmaName = userData?.name || userData?.fullname || "My Pharma";

  const scrollToBottom = () => {
    if (chatEndRef.current)
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (pharmaId) {
      fetchPharmaTickets();
    }
  }, [pharmaId]);

  // --- 2. API: FETCH ALL TICKETS ---
  const fetchPharmaTickets = async () => {
    setLoading(true);
    const url = `/pharma-ticket/ticket-get-by-pharma/${pharmaId}`;
    try {
      const res = await axiosConfig.get(url);
      setTicketList(res.data?.data || []);
    } catch (err) {
      console.error("❌ Ticket API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // --- 3. API: FETCH CHAT MESSAGES ---
  const fetchChats = async (ticketId) => {
    setChatLoading(true);
    const url = `/pharma-conversation/get-by-pharma/${pharmaId}`;
    try {
      const res = await axiosConfig.get(url);
      const allConvs = res.data.data || [];
      const currentChat = allConvs.find(
        (c) =>
          c._id === ticketId ||
          c.ticketId?._id === ticketId ||
          c.ticketId === ticketId,
      );

      if (currentChat) {
        setMessages(currentChat.messages || []);
      } else {
        setMessages([]);
      }
      setTimeout(scrollToBottom, 100);
    } catch (err) {
      console.error("❌ Chat API Error:", err);
    } finally {
      setChatLoading(false);
    }
  };

  // --- 4. API: SEND MESSAGE ---
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedTicket) return;

    const payload = {
      pharmaId: pharmaId,
      adminId:
        selectedTicket.adminId?._id ||
        selectedTicket.adminId ||
        "6912d3eb9d6774fee5440d96",
      ticketId: selectedTicket._id,
      senderType: "pharma",
      message: newMessage,
    };

    try {
      await axiosConfig.post("/pharma-conversation/send", payload);
      setNewMessage("");
      fetchChats(selectedTicket._id);
    } catch (err) {
      console.error("❌ Send Message Error:", err);
    }
  };

  const handleOpenChat = (ticket) => {
    setSelectedTicket(ticket);
    setChatModal(true);
    fetchChats(ticket._id);
  };

  return (
    <Container fluid className="mt-4 text-dark">
      <Row className="mb-3">
        <Col>
          <h3 className="font-weight-bold">Pharma Ticket History</h3>
        </Col>
      </Row>

      <Card className="border-0 shadow-sm mt-3">
        <CardBody className="p-0">
          <div className="table-responsive">
            <Table hover className="text-center align-middle m-0 text-dark">
              <thead className="bg-light">
                <tr>
                  <th>S.No</th>
                  <th>Ticket ID</th>
                  <th>Pharma Name</th> {/* नया कॉलम */}
                  <th className="text-left">Concern Name</th>
                  <th>Status</th>
                  <th>Chat</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="7" className="py-5">
                      <Spinner color="primary" />
                    </td>
                  </tr>
                ) : ticketList.length > 0 ? (
                  ticketList.map((ticket, index) => (
                    <tr key={ticket._id} className="border-bottom">
                      <td>{index + 1}</td>
                      <td className="font-weight-bold">
                        {ticket._id
                          ?.substring(ticket._id.length - 8)
                          .toUpperCase()}
                      </td>
                      <td>{pharmaName}</td> {/* यहाँ फार्मा का नाम दिखेगा */}
                      <td className="text-left">
                        {ticket.concernName || ticket.ticketTitle || "N/A"}
                      </td>
                      <td>
                        <Badge
                          pill
                          color={
                            ticket.status === "Open" ? "success" : "secondary"
                          }
                        >
                          {ticket.status}
                        </Badge>
                      </td>
                      <td>
                        <Button
                          color="link"
                          className="p-0"
                          onClick={() => handleOpenChat(ticket)}
                        >
                          <MessageSquare size={20} className="text-primary" />
                        </Button>
                      </td>
                      <td>
                        <Button
                          color="link"
                          className="p-0"
                          onClick={() => {
                            setSelectedTicket(ticket);
                            setViewModal(true);
                          }}
                        >
                          <Eye size={20} className="text-success" />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="py-5 text-muted">
                      No tickets found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </CardBody>
      </Card>

      {/* CHAT MODAL (As it was) */}
      <Modal
        isOpen={chatModal}
        toggle={() => setChatModal(false)}
        centered
        size="md"
      >
        <ModalHeader toggle={() => setChatModal(false)}>
          Pharma Conversation
        </ModalHeader>
        <ModalBody className="p-0 bg-light">
          <div style={{ height: "400px", overflowY: "auto", padding: "15px" }}>
            {chatLoading ? (
              <div className="text-center mt-5">
                <Spinner size="sm" />
              </div>
            ) : messages.length > 0 ? (
              messages.map((m, i) => (
                <div
                  key={i}
                  className={`d-flex mb-2 ${m.senderType === "pharma" ? "justify-content-end" : "justify-content-start"}`}
                >
                  <div
                    className={`p-2 rounded shadow-sm ${m.senderType === "pharma" ? "bg-primary text-white" : "bg-white text-dark"}`}
                    style={{ maxWidth: "80%", fontSize: "14px" }}
                  >
                    {m.message}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted mt-5">
                No messages yet.
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="p-3 bg-white border-top">
            <form onSubmit={handleSendMessage} className="d-flex">
              <Input
                placeholder="Type your message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <Button color="primary" className="ml-2" type="submit">
                <Send size={18} />
              </Button>
            </form>
          </div>
        </ModalBody>
      </Modal>

      {/* VIEW MODAL (Details) */}
      <Modal isOpen={viewModal} toggle={() => setViewModal(false)} centered>
        <ModalHeader toggle={() => setViewModal(false)}>
          Ticket Details
        </ModalHeader>
        <ModalBody>
          {selectedTicket && (
            <div className="p-2">
              <p>
                <strong>Ticket ID:</strong> {selectedTicket._id}
              </p>
              <p>
                <strong>Title:</strong>{" "}
                {selectedTicket.ticketTitle || selectedTicket.concernName}
              </p>
              <p>
                <strong>Description:</strong> {selectedTicket.description}
              </p>
              <p>
                <strong>Status:</strong> {selectedTicket.status}
              </p>
              {selectedTicket.image && (
                <div>
                  <strong>Attachment:</strong>
                  <br />
                  <img
                    src={`https://node.rxchartsquare.com/${selectedTicket.image}`}
                    alt="att"
                    style={{
                      maxWidth: "100%",
                      marginTop: "10px",
                      borderRadius: "5px",
                    }}
                  />
                </div>
              )}
            </div>
          )}
        </ModalBody>
      </Modal>
    </Container>
  );
};

export default TicketHistory;