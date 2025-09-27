import React, { useState } from 'react';
import { Upload, Button, message, Form, Input, Card, Typography } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { parseResume, ExtractedInfo } from '../../services/resumeParser';

const { Text } = Typography;

interface ResumeUploadProps {
  onInfoExtracted: (info: ExtractedInfo & { resumeFile: File }) => void;
}

const ResumeUpload: React.FC<ResumeUploadProps> = ({ onInfoExtracted }) => {
  const [loading, setLoading] = useState(false);
  const [extractedInfo, setExtractedInfo] = useState<ExtractedInfo>({});
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [form] = Form.useForm();

  const handleUpload = async (file: File) => {
    setLoading(true);
    try {
      const info = await parseResume(file);
      setExtractedInfo(info);
      setResumeFile(file);
      form.setFieldsValue(info);
      
      if (info.name || info.email || info.phone) {
        message.success('Resume uploaded successfully! Please verify the extracted information.');
      } else {
        message.success('Resume uploaded! Please fill in your details below.');
      }
    } catch (error) {
      message.warning('Resume uploaded but could not extract information. Please fill in your details.');
      setResumeFile(file);
    } finally {
      setLoading(false);
    }
    return false;
  };

  const handleSubmit = (values: any) => {
    if (!resumeFile) {
      message.error('Please upload a resume first.');
      return;
    }
    
    onInfoExtracted({
      ...values,
      resumeFile
    });
  };

  return (
    <div style={{ maxWidth: 500, margin: '0 auto', padding: 20 }}>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <h2>Upload Your Resume</h2>
          <p style={{ color: '#666' }}>Upload your resume to start the interview</p>
        </div>
        
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <Upload
            beforeUpload={(file) => {
              const isValidType = file.type === 'application/pdf' || 
                                 file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
                                 file.name.endsWith('.pdf') || file.name.endsWith('.docx');
              
              if (!isValidType) {
                message.error('Please upload a PDF or DOCX file!');
                return false;
              }
              
              const isValidSize = file.size / 1024 / 1024 < 10; // 10MB limit
              if (!isValidSize) {
                message.error('File size must be less than 10MB!');
                return false;
              }
              
              handleUpload(file);
              return false;
            }}
            accept=".pdf,.docx"
            showUploadList={false}
            multiple={false}
          >
            <Button 
              icon={<UploadOutlined />} 
              loading={loading}
              type="primary"
              size="large"
            >
              Upload Resume (PDF/DOCX)
            </Button>
          </Upload>
          <div style={{ marginTop: 8, color: '#666', fontSize: 12 }}>
            Supported formats: PDF, DOCX (Max 10MB)
          </div>
        </div>

        {resumeFile && (
          <div>
            <div style={{ 
              textAlign: 'center', 
              marginBottom: 20,
              padding: 10,
              background: '#f6ffed',
              borderRadius: 6,
              border: '1px solid #b7eb8f'
            }}>
              <Text style={{ color: '#52c41a' }}>
                ✅ Uploaded: {resumeFile.name}
              </Text>
            </div>
            
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              initialValues={extractedInfo}
            >
              <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: 'Please enter your name' }]}
              >
                <Input placeholder="Enter your full name" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
              >
                <Input placeholder="Enter your email address" />
              </Form.Item>

              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: 'Please enter your phone number' }]}
              >
                <Input placeholder="Enter your phone number" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Start Interview
                </Button>
              </Form.Item>
            </Form>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ResumeUpload;