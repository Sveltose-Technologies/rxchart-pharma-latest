// import React, { useState, useEffect, useRef } from "react";
// import {
//   Card,
//   CardBody,
//   Row,
//   Col,
//   Button,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Spinner,
//   Badge,
// } from "reactstrap";
// import { Eye, Trash2 } from "react-feather";
// import axiosConfig from "../../../axiosConfig";
// import { AgGridReact } from "ag-grid-react";
// import { ContextLayout } from "../../../utility/context/Layout";
// import swal from "sweetalert";

// import "../../../assets/scss/plugins/tables/_agGridStyleOverride.scss";

// const TicketHistoryMessage = ({ ticketId, pharmaId }) => {
//   const gridApi = useRef(null);

//   const [loading, setLoading] = useState(false);
//   const [ticketHistoryList, setTicketHistoryList] = useState([]);

//   const [viewModal, setViewModal] = useState(false);
//   const [selectedHistory, setSelectedHistory] = useState(null);

//   // Fetch all ticket histories for a ticket or pharma
//   const fetchTicketHistories = async () => {
//     setLoading(true);
//     try {
//       let res;
//       if (ticketId) {
//         res = await axiosConfig.get(
//           `/pharma-ticket-history/get-by-ticket/${ticketId}`,
//         );
//       } else if (pharmaId) {
//         res = await axiosConfig.get(
//           `/pharma-ticket-history/get-by-pharma/${pharmaId}`,
//         );
//       } else {
//         res = await axiosConfig.get("/pharma-ticket-history/getall");
//       }
//       setTicketHistoryList(res.data?.data || []);
//     } catch (err) {
//       console.error("Error fetching ticket history:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTicketHistories();
//   }, [ticketId, pharmaId]);

//   // Delete ticket history
//   const deleteHistory = async (historyId) => {
//     const ok = await swal({
//       title: "Delete History?",
//       icon: "warning",
//       buttons: ["No", "Yes"],
//     });
//     if (ok) {
//       try {
//         await axiosConfig.delete(`/pharma-ticket-history/delete/${historyId}`);
//         swal("Deleted!", "Ticket history deleted.", "success");
//         fetchTicketHistories();
//       } catch (err) {
//         console.error(err);
//         swal("Error", "Failed to delete history.", "error");
//       }
//     }
//   };

//   // AG Grid columns
//   const columnDefs = [
//     { headerName: "S.No", valueGetter: "node.rowIndex + 1", width: 70 },
//     { headerName: "Message", field: "message", flex: 1 },
//     { headerName: "Ticket ID", field: "ticketId", width: 200 },
//     { headerName: "Created At", field: "createdAt", width: 150 },
//     {
//       headerName: "Action",
//       width: 120,
//       cellRendererFramework: (params) => (
//         <div className="actions">
//           <Eye
//             size={18}
//             className="mr-1 text-success cursor-pointer"
//             onClick={() => {
//               setSelectedHistory(params.data);
//               setViewModal(true);
//             }}
//           />
//           <Trash2
//             size={18}
//             className="text-danger cursor-pointer"
//             onClick={() => deleteHistory(params.data._id)}
//           />
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="container-fluid mt-2">
//       <Row className="mb-2">
//         <Col md="6">
//           <h3>Ticket History</h3>
//         </Col>
//       </Row>

//       <Card>
//         <CardBody>
//           {loading ? (
//             <Spinner />
//           ) : (
//             <div
//               className="ag-theme-material w-100"
//               style={{ height: "400px" }}
//             >
//               <ContextLayout.Consumer>
//                 {(context) => (
//                   <AgGridReact
//                     onGridReady={(p) => (gridApi.current = p.api)}
//                     rowData={ticketHistoryList}
//                     columnDefs={columnDefs}
//                     pagination
//                     paginationPageSize={10}
//                   />
//                 )}
//               </ContextLayout.Consumer>
//             </div>
//           )}
//         </CardBody>
//       </Card>

//       {/* VIEW MODAL */}
//       <Modal isOpen={viewModal} toggle={() => setViewModal(false)} size="lg">
//         <ModalHeader toggle={() => setViewModal(false)}>
//           Ticket History Details
//         </ModalHeader>
//         <ModalBody>
//           {selectedHistory && (
//             <>
//               <p>
//                 <b>Ticket ID:</b> {selectedHistory.ticketId}
//               </p>
//               <p>
//                 <b>Message:</b> {selectedHistory.message}
//               </p>
//               <p>
//                 <b>Created At:</b> {selectedHistory.createdAt}
//               </p>
//               <p>
//                 <b>Updated At:</b> {selectedHistory.updatedAt}
//               </p>
//               <p>
//                 <b>Pharma ID:</b> {selectedHistory.pharmaId}
//               </p>
//             </>
//           )}
//         </ModalBody>
//       </Modal>
//     </div>
//   );
// };

// export default TicketHistoryMessage;


import React from 'react'
import PropTypes from 'prop-types'

function TicketHistoryMessage(props) {
  return (
    <div>
      
    </div>
  )
}

TicketHistoryMessage.propTypes = {

}

export default TicketHistoryMessage


