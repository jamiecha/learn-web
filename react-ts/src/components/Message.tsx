import React, { useEffect } from 'react';
import type { MessageProps, MessageType } from '../types';
import { MESSAGE_DURATION } from '../utils/constants';

/**
 * 알림 메시지를 표시하는 컴포넌트
 * 성공, 오류, 정보 메시지를 다른 색상으로 표시합니다
 */
const Message: React.FC<MessageProps> = ({ text, type, onClose }) => {
  /**
   * 메시지 타입에 따른 스타일 클래스를 반환하는 함수
   * @param messageType - 메시지 타입 ('success', 'error', 'info')
   * @returns Tailwind CSS 클래스 문자열
   */
  const getMessageStyles = (messageType: MessageType): string => {
    const baseClasses = 'px-6 py-4 rounded-lg shadow-lg border-l-4 flex items-center justify-between';
    
    switch (messageType) {
      case 'success':
        return `${baseClasses} bg-green-50 border-green-500 text-green-800`;
      case 'error':
        return `${baseClasses} bg-red-50 border-red-500 text-red-800`;
      case 'info':
      default:
        return `${baseClasses} bg-blue-50 border-blue-500 text-blue-800`;
    }
  };

  /**
   * 메시지 타입에 따른 아이콘을 반환하는 함수
   * @param messageType - 메시지 타입
   * @returns 이모지 아이콘 문자열
   */
  const getMessageIcon = (messageType: MessageType): string => {
    switch (messageType) {
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      case 'info':
      default:
        return 'ℹ️';
    }
  };

  // 일정 시간 후 자동으로 메시지를 닫는 useEffect
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, MESSAGE_DURATION);

    // 컴포넌트가 언마운트되거나 의존성이 변경될 때 타이머 정리
    return () => {
      clearTimeout(timer);
    };
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md animate-fadeIn">
      {/* 애니메이션을 위한 CSS는 별도로 정의되어야 함 */}
      <div className={getMessageStyles(type)}>
        {/* 메시지 내용 */}
        <div className="flex items-center gap-3">
          {/* 아이콘 */}
          <span className="text-xl" role="img" aria-label={`${type} icon`}>
            {getMessageIcon(type)}
          </span>
          
          {/* 메시지 텍스트 */}
          <span className="font-medium">{text}</span>
        </div>

        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="ml-4 text-xl hover:opacity-70 focus:outline-hidden focus:opacity-70 
                   transition-opacity"
          aria-label="메시지 닫기"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Message;