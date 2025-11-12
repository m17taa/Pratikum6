import React from "react";
import { ListGroup, Button } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";

const TaskList = ({ tasks, deleteTask, editTask }) => {
  return (
    <ListGroup>
      <AnimatePresence>
        {tasks.map((task, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ListGroup.Item className="d-flex justify-content-between align-items-center mt-2">
              <span>{task}</span>
              <div>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => editTask(index)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteTask(index)}
                >
                  Hapus
                </Button>
              </div>
            </ListGroup.Item>
          </motion.div>
        ))}
      </AnimatePresence>
    </ListGroup>
  );
};

export default TaskList;
