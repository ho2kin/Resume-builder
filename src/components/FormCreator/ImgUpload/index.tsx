import React from 'react';
import { Button, Input, message, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { RcFile } from 'antd/lib/upload';
import { FormattedMessage, useIntl } from 'react-intl';
import './index.less';

/** 本地图片大小限制：2MB（图片以 base64 存入 localStorage，避免超出配额） */
const MAX_IMG_SIZE = 2 * 1024 * 1024;

type ImgUploadProps = {
  /** 当前值（URL 或 base64 dataURL） */
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
};

/**
 * 地址输入 + 本地上传图片
 * @description 值为字符串（Web URL 或 dataURL），选择本地图片后转为 dataURL 回填
 */
export const ImgUpload: React.FC<ImgUploadProps> = props => {
  const { value, onChange, placeholder } = props;
  const intl = useIntl();

  const beforeUpload = (file: RcFile) => {
    if (file.size > MAX_IMG_SIZE) {
      message.error(intl.formatMessage({ id: '图片大小不能超过 2MB' }));
      return false;
    }
    if (window.FileReader) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          onChange?.(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    } else {
      message.error(
        intl.formatMessage({
          id: '您当前浏览器不支持 FileReader，建议使用谷歌浏览器',
        })
      );
    }
    // 阻止 antd 默认上传行为，文件仅在本地读取
    return false;
  };

  return (
    <div className="img-upload-field">
      <Input
        value={value}
        placeholder={placeholder}
        onChange={e => onChange?.(e.target.value)}
      />
      <Upload
        accept="image/*"
        showUploadList={false}
        beforeUpload={beforeUpload}
      >
        <Button>
          <UploadOutlined />
          <FormattedMessage id="本地上传" />
        </Button>
      </Upload>
    </div>
  );
};
