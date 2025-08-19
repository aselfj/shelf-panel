"use client";

import { useCallback, useState, useRef, useEffect } from 'react';
import { Department, BaseEmployee, Workstation } from '@/lib/types';

interface OrgChartProps {
    departments: Department[];
    onEmployeeClick?: (employee: BaseEmployee | null, workstationId: string) => void;
}

interface Position {
    x: number;
    y: number;
}

interface DraggedArea {
    name: string;
    x: number;
    y: number;
}

export default function OrgChart({ departments, onEmployeeClick }: OrgChartProps) {
    // 基础状态
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0.7); // 更小的初始缩放比例，以便看到完整布局
    const [position, setPosition] = useState<Position>({ x: 0, y: 0 }); // 默认位置
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState<Position>({ x: 0, y: 0 });

    // 区域拖动状态
    const [areaPositions, setAreaPositions] = useState<Record<string, Position>>({});
    const [draggedArea, setDraggedArea] = useState<DraggedArea | null>(null);
    const [dragInitialPosition, setDragInitialPosition] = useState<Position | null>(null);
    const [dragInitialMousePosition, setDragInitialMousePosition] = useState<Position | null>(null);

    // 设置初始位置到屏幕中心
    //  监听容器尺寸变化，但不要再设置 position = w/2, h/2
    useEffect(() => {
        if (!containerRef.current) return;
        const ro = new ResizeObserver(() => {
            // 如果需要根据容器尺寸重算别的东西，可以在这里做
            // 注意：不要 setPosition(w/2, h/2)
        });
        ro.observe(containerRef.current);
        return () => ro.disconnect();
    }, []);


    // 处理滚轮缩放
    const handleWheel = useCallback((e: WheelEvent) => {
        if (e.ctrlKey) {
            e.preventDefault();
            const delta = e.deltaY * -0.01;
            setScale(scale => Math.min(Math.max(0.5, scale + delta), 2));
        }
    }, []);

    // 处理鼠标移动
    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (isDragging && !draggedArea) {
            // 画布拖动
            setPosition({
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        } else if (draggedArea && dragInitialPosition && dragInitialMousePosition) {
            // 部门区域拖动
            const containerRect = containerRef.current?.getBoundingClientRect();
            if (containerRect) {
                // 计算鼠标移动的距离
                const deltaX = (e.clientX - dragInitialMousePosition.x) / scale;
                const deltaY = (e.clientY - dragInitialMousePosition.y) / scale;

                // 应用移动距离到初始位置
                setAreaPositions(prev => ({
                    ...prev,
                    [draggedArea.name]: {
                        x: dragInitialPosition.x + deltaX,
                        y: dragInitialPosition.y + deltaY
                    }
                }));
            }
        }
    }, [isDragging, draggedArea, dragStart, scale, dragInitialPosition, dragInitialMousePosition]);

    // 处理鼠标按下
    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        if (!draggedArea) {  // 只有在没有拖动区域时才允许画布拖动
            setIsDragging(true);
            setDragStart({
                x: e.clientX - position.x,
                y: e.clientY - position.y
            });
        }
    }, [position, draggedArea]);

    // 处理鼠标释放
    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
        if (draggedArea) {
            setDraggedArea(null);
            setDragInitialPosition(null);
            setDragInitialMousePosition(null);
        }
    }, [draggedArea]);

    // 添加事件监听
    useEffect(() => {
        const container = containerRef.current;
        if (container) {
            container.addEventListener('wheel', handleWheel, { passive: false });
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);

            return () => {
                container.removeEventListener('wheel', handleWheel);
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [handleWheel, handleMouseMove, handleMouseUp]);

    // 处理区域拖动开始
    const handleAreaDragStart = (e: React.MouseEvent, areaName: string, x: number, y: number) => {
        e.stopPropagation(); // 防止触发画布拖动

        // 记住当前区域的位置（优先使用已存在的位置，否则使用初始位置）
        const currentPosition = areaPositions[areaName] ?? { x, y };
        setDragInitialPosition(currentPosition);

        // 记住鼠标的初始位置
        setDragInitialMousePosition({
            x: e.clientX,
            y: e.clientY
        });

        setDraggedArea({ name: areaName, x, y });
    };

    // 计算每个部门的列数和行数
    const getDepartmentGrid = (workstationCount: number) => {
        const aspectRatio = 1.5; // 理想的宽高比
        const area = workstationCount;
        const cols = Math.ceil(Math.sqrt(area * aspectRatio));
        const rows = Math.ceil(area / cols);
        return { cols, rows };
    };

    // 根据数据库中的部门数据生成区域
    const areas = departments.map(department => {
        const workstationCount = (department.workstations || []).length;
        const { cols, rows } = getDepartmentGrid(workstationCount);
        return {
            name: department.name,
            x: department.x,
            y: department.y,
            width: department.width,
            height: department.height,
            cols,
            rows,
            slots: (department.workstations || []).map(ws => ({
                ...ws,
                employee: (department.employees || []).find(emp => emp.workstationId === ws.id) || null
            } as Workstation))
        };
    });

    return (
        <div
            ref={containerRef}
            className="w-full h-full overflow-hidden bg-gray-50 cursor-grab"
            onMouseDown={handleMouseDown}
            style={{ touchAction: 'none' }}
        >
            <div
                className="relative w-full h-full"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                    transformOrigin: 'center',
                    transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                }}
            >
                {/* 渲染区域和位置 */}
                <div className="absolute left-1/2 top-1/2">
                    {areas.map((area) => (
                        <div
                            key={area.name}
                            className="absolute border-2 border-gray-200 rounded-lg bg-white/50"
                            style={{
                                left: areaPositions[area.name]?.x ?? area.x,
                                top: areaPositions[area.name]?.y ?? area.y,
                                width: area.width,
                                height: area.height,
                                transform: draggedArea?.name === area.name
                                    ? 'translate(-50%, -50%) scale(1.02)'
                                    : 'translate(-50%, -50%)',
                                transition: draggedArea ? 'none' : 'transform 0.2s ease-out'
                            }}
                        >
                            <div
                                className="absolute -top-6 left-0 right-0 text-center cursor-move"
                                onMouseDown={(e) => handleAreaDragStart(e, area.name, area.x, area.y)}
                            >
                                <span className="bg-white px-2 py-1 text-sm font-medium rounded-md shadow-sm select-none">
                                    {area.name}
                                </span>
                            </div>

                            {/* 渲染工位 */}
                            <div
                                className="grid gap-2 p-4 h-full"
                                style={{
                                    gridTemplateColumns: `repeat(${area.cols}, 1fr)`,
                                    gridTemplateRows: `repeat(${area.rows}, 1fr)`
                                }}
                            >
                                {area.slots.map((workstation) => (
                                    <div
                                        key={workstation.id}
                                        onClick={() => onEmployeeClick?.(workstation.employee || null, workstation.id)}
                                        className={`border rounded p-3 flex flex-col items-center justify-center transition-colors min-h-[60px] cursor-pointer hover:shadow-md
                      ${workstation.employee
                        ? 'bg-green-50 border-green-200 hover:bg-green-100' // 有员工
                        : workstation.status === 'maintenance'
                          ? 'bg-gray-50 border-gray-200 hover:bg-gray-100' // 维护中
                          : 'bg-white border-blue-200 hover:bg-blue-50'    // 空闲
                      }`}
                                    >
                                        <span className={`text-xs font-medium mb-1 ${
                                          workstation.employee 
                                            ? 'text-green-600' 
                                            : workstation.status === 'maintenance'
                                              ? 'text-gray-600'
                                              : 'text-blue-600'
                                        }`}>
                                            {workstation.code}
                                        </span>
                                        {workstation.employee && (
                                            <span className="text-xs text-green-500 text-center font-medium whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                                                {workstation.employee.fullName}
                                            </span>
                                        )}
                                        {!workstation.employee && (
                                            <span className={`text-xs italic ${
                                              workstation.status === 'maintenance'
                                                ? 'text-gray-400'
                                                : 'text-blue-400'
                                            }`}>
                                                {workstation.status === 'maintenance' ? '维护中' : '空闲'}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 缩放控制器 */}
            <div className="absolute bottom-4 right-4 flex gap-2">
                <button
                    className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center hover:bg-gray-50"
                    onClick={() => setScale(s => Math.min(s + 0.1, 2))}
                >
                    <span className="text-gray-600">+</span>
                </button>
                <button
                    className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center hover:bg-gray-50"
                    onClick={() => setScale(s => Math.max(s - 0.1, 0.5))}
                >
                    <span className="text-gray-600">-</span>
                </button>
            </div>
        </div>
    );
}
