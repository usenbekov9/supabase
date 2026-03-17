import React, { useEffect, useState } from 'react'
import { getAllUsers } from '../service/userService'
import { Spin, Table, Avatar, Space, Tag, Typography } from 'antd';
import AddUserForm from './AddUserForm';

const { Text } = Typography;

const UserList = () => {
    const [users, setUsers] = useState(null);

    const fetchUsers = () => {
        getAllUsers().then((data) => {
            setUsers(data);
        });
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    if (users === null) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '50px' }}>
                {/* Заменил tip на description */}
                <Spin size="large" description="Загрузка данных..." />
            </div>
        );
    }

    const columns = [
       // ... внутри columns в UserList.jsx
{
    title: 'Сотрудник',
    key: 'user',
    render: (_, record) => (
        <Space>
            <Avatar 
                // Если ссылки нет или она пустая, передаем null, а не ""
                src={record.avatar || null} 
                size={50}
            >
                {/* Если фото нет, покажем первую букву имени */}
                {record.first_name?.[0]?.toUpperCase()}
            </Avatar>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <Text strong>{record.first_name} {record.last_name}</Text>
                <Text type="secondary" style={{ fontSize: '12px' }}>ИНН: {record.inn}</Text>
            </div>
        </Space>
    )
},
        { title: 'Дата рождения', dataIndex: 'date', key: 'date' },
        {
            title: 'Пол',
            dataIndex: 'gender',
            key: 'gender',
            render: (gender) => (
                <Tag color={gender === 'male' ? 'blue' : 'magenta'}>
                    {gender === 'male' ? 'Мужской' : 'Женский'}
                </Tag>
            )
        },
        {
            title: 'Адрес',
            key: 'address',
            render: (_, record) => (
                <div>
                    <Text>{record.city}</Text><br />
                    <Text type="secondary" style={{ fontSize: '12px' }}>{record.street}</Text>
                </div>
            )
        }
    ];

    return (
        // Заменил direction на orientation
        <Space orientation="vertical" size="middle" style={{ display: 'flex' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <AddUserForm onUserAdded={fetchUsers} />
            </div>
            <Table 
                dataSource={users} 
                columns={columns} 
                rowKey="id" 
                pagination={{ pageSize: 5 }}
                bordered
            />
        </Space>
    );
};

export default UserList;