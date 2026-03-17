import React, { useState } from 'react';
import { Modal, Button, Form, Input, Select, Upload, message, Space, App } from 'antd'; // Добавил App
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';
import { supabase } from '../supabase';

const AddUserForm = ({ onUserAdded }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const { message: messageApi } = App.useApp(); // Используем хук для сообщений

    // Функция для очистки имени файла от кириллицы и пробелов
    const cleanFileName = (name) => {
        return name.replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, "_");
    };

    const handleUpload = async (file) => {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${cleanFileName(file.name)}`; // Уникальное имя
        
        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from('avatars').getPublicUrl(fileName);
        return data.publicUrl;
    };

    const onFinish = async (values) => {
        setLoading(true);
        try {
            let avatarUrl = null;
            // Правильная проверка наличия файла
            if (values.avatar_upload && values.avatar_upload.length > 0) {
                avatarUrl = await handleUpload(values.avatar_upload[0].originFileObj);
            }

            const { avatar_upload, ...otherValues } = values;

            const { error } = await supabase.from('users').insert([
                { ...otherValues, avatar: avatarUrl } 
            ]);

            if (error) throw error;

            messageApi.success('Пользователь успешно добавлен');
            form.resetFields();
            setIsModalOpen(false);
            onUserAdded();
        } catch (error) {
            messageApi.error('Ошибка: ' + (error.message || 'Ошибка загрузки'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>
                Добавить пользователя
            </Button>
            <Modal title="Новый сотрудник" open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null}>
                <Form form={form} layout="vertical" onFinish={onFinish}>
                    <Space style={{ display: 'flex' }} align="baseline">
                        <Form.Item name="first_name" label="Имя" rules={[{ required: true }]}><Input /></Form.Item>
                        <Form.Item name="last_name" label="Фамилия"><Input /></Form.Item>
                    </Space>
                    <Form.Item name="inn" label="ИНН"><Input /></Form.Item>
                    <Form.Item name="gender" label="Пол">
                        <Select options={[{ value: 'male', label: 'Мужской' }, { value: 'female', label: 'Женский' }]} />
                    </Form.Item>
                    {/* Исправленный блок загрузки */}
                    <Form.Item 
                        name="avatar_upload" 
                        label="Фотография"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                    >
                        <Upload beforeUpload={() => false} maxCount={1} listType="picture">
                            <Button icon={<UploadOutlined />}>Выбрать файл</Button>
                        </Upload>
                    </Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading} block size="large">Создать</Button>
                </Form>
            </Modal>
        </>
    );
};

export default AddUserForm;