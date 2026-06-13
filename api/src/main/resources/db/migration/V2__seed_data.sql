INSERT INTO role (code, name) VALUES
    ('RL001', 'ADMIN'),
    ('RL002', 'STAFF');

INSERT INTO department (code, name) VALUES
    ('DP001', 'Cardiology'),
    ('DP002', 'Emergency'),
    ('DP003', 'Surgery'),
    ('DP004', 'Pediatrics'),
    ('DP005', 'Oncology'),
    ('DP006', 'Neurology');

-- BCrypt hash for password: admin123
INSERT INTO app_user (code, first_name, last_name, email, password, role_id, department_id)
VALUES ('UA001', 'Admin', 'User', 'admin@meditrack.com',
    '$2a$10$7t8ziezuyymCN4IPIlqm5uFMKuvHojIU5osiNHZl8WGfpLv7fmFvG',
    (SELECT id FROM role WHERE code = 'RL001'), NULL);

INSERT INTO device_category (code, name) VALUES
    ('DC001', 'Monitoring'),
    ('DC002', 'Imaging'),
    ('DC003', 'Surgical'),
    ('DC004', 'Respiratory'),
    ('DC005', 'Diagnostic');

-- Cardiology (DP001)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM001', 'Room A', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP001')),
    ('RM002', 'Room B', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP001')),
    ('RM004', 'Cardiology Ward A', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP001')),
    ('RM005', 'Cardiology ICU', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP001')),
    ('RM006', 'Cardiology Consultation', 'CONSULTATION', 2, (SELECT id FROM department WHERE code = 'DP001'));

-- Emergency (DP002)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM003', 'Emergency Bay', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP002')),
    ('RM007', 'Emergency Bay B', 'TRIPLE', 3, (SELECT id FROM department WHERE code = 'DP002')),
    ('RM008', 'Trauma Room', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP002')),
    ('RM009', 'Emergency Observation', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP002'));

-- Surgery (DP003)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM010', 'OR-1', 'OPERATING', 1, (SELECT id FROM department WHERE code = 'DP003')),
    ('RM011', 'OR-2', 'OPERATING', 1, (SELECT id FROM department WHERE code = 'DP003')),
    ('RM012', 'Post-Op Recovery', 'TRIPLE', 3, (SELECT id FROM department WHERE code = 'DP003'));

-- Pediatrics (DP004)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM013', 'Pediatrics Ward A', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP004')),
    ('RM014', 'Pediatrics Ward B', 'TRIPLE', 3, (SELECT id FROM department WHERE code = 'DP004')),
    ('RM015', 'Pediatrics Consultation', 'CONSULTATION', 2, (SELECT id FROM department WHERE code = 'DP004'));

-- Oncology (DP005)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM016', 'Oncology Ward A', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP005')),
    ('RM017', 'Oncology Treatment', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP005')),
    ('RM018', 'Oncology Consultation', 'CONSULTATION', 2, (SELECT id FROM department WHERE code = 'DP005'));

-- Neurology (DP006)
INSERT INTO room (code, name, room_type, capacity, department_id) VALUES
    ('RM019', 'Neurology Ward A', 'DOUBLE', 2, (SELECT id FROM department WHERE code = 'DP006')),
    ('RM020', 'Neurology ICU', 'SINGLE', 1, (SELECT id FROM department WHERE code = 'DP006')),
    ('RM021', 'Neurology Consultation', 'CONSULTATION', 2, (SELECT id FROM department WHERE code = 'DP006'));

-- Room A (RM001)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD001', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM001'), (SELECT id FROM department WHERE code = 'DP001'));

-- Room B (RM002)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD002', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM002'), (SELECT id FROM department WHERE code = 'DP001'));

-- Emergency Bay (RM003)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD003', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM003'), (SELECT id FROM department WHERE code = 'DP002'));

-- Cardiology Ward A (RM004)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD004', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM004'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD005', 'ELECTRIC', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM004'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD006', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM004'), (SELECT id FROM department WHERE code = 'DP001'));

-- Cardiology ICU (RM005)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD007', 'MECHANICAL', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM005'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD008', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM005'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD009', 'MECHANICAL', 'AVAILABLE', 'DEFECTIVE', (SELECT id FROM room WHERE code = 'RM005'), (SELECT id FROM department WHERE code = 'DP001'));

-- Cardiology Consultation (RM006)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD010', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM006'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD011', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM006'), (SELECT id FROM department WHERE code = 'DP001')),
    ('BD012', 'HOSPITALIZATION', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM006'), (SELECT id FROM department WHERE code = 'DP001'));

-- Emergency Bay B (RM007)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD013', 'CARE', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM007'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD014', 'MECHANICAL', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM007'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD015', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM007'), (SELECT id FROM department WHERE code = 'DP002'));

-- Trauma Room (RM008)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD016', 'ELECTRIC', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM008'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD017', 'MECHANICAL', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM008'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD018', 'ELECTRIC', 'AVAILABLE', 'DEFECTIVE', (SELECT id FROM room WHERE code = 'RM008'), (SELECT id FROM department WHERE code = 'DP002'));

-- Emergency Observation (RM009)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD019', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM009'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD020', 'CARE', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM009'), (SELECT id FROM department WHERE code = 'DP002')),
    ('BD021', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM009'), (SELECT id FROM department WHERE code = 'DP002'));

-- Surgery OR-1 (RM010)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD022', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM010'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD023', 'MECHANICAL', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM010'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD024', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM010'), (SELECT id FROM department WHERE code = 'DP003'));

-- Surgery OR-2 (RM011)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD025', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM011'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD026', 'MECHANICAL', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM011'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD027', 'ELECTRIC', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM011'), (SELECT id FROM department WHERE code = 'DP003'));

-- Post-Op Recovery (RM012)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD028', 'CARE', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM012'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD029', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM012'), (SELECT id FROM department WHERE code = 'DP003')),
    ('BD030', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM012'), (SELECT id FROM department WHERE code = 'DP003'));

-- Pediatrics Ward A (RM013)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD031', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM013'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD032', 'CARE', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM013'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD033', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM013'), (SELECT id FROM department WHERE code = 'DP004'));

-- Pediatrics Ward B (RM014)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD034', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM014'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD035', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM014'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD036', 'ELECTRIC', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM014'), (SELECT id FROM department WHERE code = 'DP004'));

-- Pediatrics Consultation (RM015)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD037', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM015'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD038', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM015'), (SELECT id FROM department WHERE code = 'DP004')),
    ('BD039', 'HOSPITALIZATION', 'AVAILABLE', 'DEFECTIVE', (SELECT id FROM room WHERE code = 'RM015'), (SELECT id FROM department WHERE code = 'DP004'));

-- Oncology Ward A (RM016)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD040', 'HOSPITALIZATION', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM016'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD041', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM016'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD042', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM016'), (SELECT id FROM department WHERE code = 'DP005'));

-- Oncology Treatment (RM017)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD043', 'MECHANICAL', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM017'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD044', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM017'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD045', 'MECHANICAL', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM017'), (SELECT id FROM department WHERE code = 'DP005'));

-- Oncology Consultation (RM018)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD046', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM018'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD047', 'CARE', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM018'), (SELECT id FROM department WHERE code = 'DP005')),
    ('BD048', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM018'), (SELECT id FROM department WHERE code = 'DP005'));

-- Neurology Ward A (RM019)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD049', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM019'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD050', 'ELECTRIC', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM019'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD051', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM019'), (SELECT id FROM department WHERE code = 'DP006'));

-- Neurology ICU (RM020)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD052', 'MECHANICAL', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM020'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD053', 'ELECTRIC', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM020'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD054', 'MECHANICAL', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM020'), (SELECT id FROM department WHERE code = 'DP006'));

-- Neurology Consultation (RM021)
INSERT INTO bed (code, bed_type, status, physical_condition, room_id, department_id) VALUES
    ('BD055', 'HOSPITALIZATION', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM021'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD056', 'CARE', 'AVAILABLE', 'GOOD', (SELECT id FROM room WHERE code = 'RM021'), (SELECT id FROM department WHERE code = 'DP006')),
    ('BD057', 'HOSPITALIZATION', 'OCCUPIED', 'GOOD', (SELECT id FROM room WHERE code = 'RM021'), (SELECT id FROM department WHERE code = 'DP006'));

INSERT INTO medical_device (code, name, stock, category_id, department_id) VALUES
    ('MD001', 'ECG Machine', 3, (SELECT id FROM device_category WHERE code = 'DC001'), (SELECT id FROM department WHERE code = 'DP001')),
    ('MD002', 'Defibrillator', 2, (SELECT id FROM device_category WHERE code = 'DC003'), (SELECT id FROM department WHERE code = 'DP001')),
    ('MD003', 'Echocardiograph', 1, (SELECT id FROM device_category WHERE code = 'DC002'), (SELECT id FROM department WHERE code = 'DP001')),

    ('MD004', 'Portable Ventilator', 4, (SELECT id FROM device_category WHERE code = 'DC004'), (SELECT id FROM department WHERE code = 'DP002')),
    ('MD005', 'Pulse Oximeter', 10, (SELECT id FROM device_category WHERE code = 'DC005'), (SELECT id FROM department WHERE code = 'DP002')),
    ('MD006', 'Infusion Pump', 6, (SELECT id FROM device_category WHERE code = 'DC001'), (SELECT id FROM department WHERE code = 'DP002')),
    ('MD007', 'Trauma Cart', 2, (SELECT id FROM device_category WHERE code = 'DC003'), (SELECT id FROM department WHERE code = 'DP002')),

    ('MD008', 'Surgical Microscope', 1, (SELECT id FROM device_category WHERE code = 'DC003'), (SELECT id FROM department WHERE code = 'DP003')),
    ('MD009', 'Electrosurgical Unit', 2, (SELECT id FROM device_category WHERE code = 'DC003'), (SELECT id FROM department WHERE code = 'DP003')),
    ('MD010', 'Anesthesia Machine', 2, (SELECT id FROM device_category WHERE code = 'DC004'), (SELECT id FROM department WHERE code = 'DP003')),

    ('MD011', 'Pediatric Ventilator', 3, (SELECT id FROM device_category WHERE code = 'DC004'), (SELECT id FROM department WHERE code = 'DP004')),
    ('MD012', 'Neonatal Monitor', 4, (SELECT id FROM device_category WHERE code = 'DC001'), (SELECT id FROM department WHERE code = 'DP004')),
    ('MD013', 'Ultrasound Machine', 1, (SELECT id FROM device_category WHERE code = 'DC002'), (SELECT id FROM department WHERE code = 'DP004')),

    ('MD014', 'Chemotherapy Pump', 5, (SELECT id FROM device_category WHERE code = 'DC001'), (SELECT id FROM department WHERE code = 'DP005')),
    ('MD015', 'PET Scanner', 1, (SELECT id FROM device_category WHERE code = 'DC002'), (SELECT id FROM department WHERE code = 'DP005')),
    ('MD016', 'Radiation Therapy Unit', 1, (SELECT id FROM device_category WHERE code = 'DC003'), (SELECT id FROM department WHERE code = 'DP005')),

    ('MD017', 'MRI Scanner', 1, (SELECT id FROM device_category WHERE code = 'DC002'), (SELECT id FROM department WHERE code = 'DP006')),
    ('MD018', 'EEG Machine', 2, (SELECT id FROM device_category WHERE code = 'DC005'), (SELECT id FROM department WHERE code = 'DP006')),
    ('MD019', 'Nerve Stimulator', 3, (SELECT id FROM device_category WHERE code = 'DC005'), (SELECT id FROM department WHERE code = 'DP006')),
    ('MD020', 'X-Ray Machine', 1, (SELECT id FROM device_category WHERE code = 'DC002'), (SELECT id FROM department WHERE code = 'DP006'));

INSERT INTO admission (code, patient_name, check_in_date, check_out_date, bed_id) VALUES
    ('AD001', 'James Carter', '2026-06-02', '2026-06-20', (SELECT id FROM bed WHERE code = 'BD005')),
    ('AD002', 'Maria Santos', '2026-06-05', '2026-06-18', (SELECT id FROM bed WHERE code = 'BD013')),
    ('AD003', 'Robert Williams', '2026-06-07', '2026-06-22', (SELECT id FROM bed WHERE code = 'BD023')),
    ('AD004', 'Emily Johnson', '2026-06-08', '2026-06-21', (SELECT id FROM bed WHERE code = 'BD032')),
    ('AD005', 'Michael Brown', '2026-06-01', '2026-06-19', (SELECT id FROM bed WHERE code = 'BD040')),
    ('AD006', 'Sarah Davis', '2026-06-10', '2026-06-24', (SELECT id FROM bed WHERE code = 'BD050'));

-- BCrypt hash for staff123: $2a$10$/9Ewd8O7oz6t3/VBcH8OXubv3./vDiqA.s3cTlhqau/Z7OxvSRbXC
INSERT INTO app_user (code, first_name, last_name, email, password, role_id, department_id) VALUES
    ('UA002', 'John', 'Smith', 'dr.smith@meditrack.com',
        '$2a$10$/9Ewd8O7oz6t3/VBcH8OXubv3./vDiqA.s3cTlhqau/Z7OxvSRbXC',
        (SELECT id FROM role WHERE code = 'RL002'), (SELECT id FROM department WHERE code = 'DP001')),
    ('UA003', 'Patricia', 'Jones', 'nurse.jones@meditrack.com',
        '$2a$10$/9Ewd8O7oz6t3/VBcH8OXubv3./vDiqA.s3cTlhqau/Z7OxvSRbXC',
        (SELECT id FROM role WHERE code = 'RL002'), (SELECT id FROM department WHERE code = 'DP002'));
