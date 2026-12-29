import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskInput from '../src/TaskInput';

describe('TaskInput', () => {
  test('Отображает поле ввода и кнопку', () => {
    render(<TaskInput taskText="" onTextChange={jest.fn()} onAdd={jest.fn()} />);
    // toBeInTheDocument проверяет наличие поля в DOM
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    // toBeInTheDocument проверяет наличие кнопки в DOM
    expect(screen.getByRole('button', { name: 'Добавить' })).toBeInTheDocument();
  });

  test('Изменяет значение при вводе текста', () => {
    function TestForm() {
      const [text, setText] = useState('');
      return <TaskInput taskText={text} onTextChange={setText} onAdd={jest.fn()} />;
    }
    render(<TestForm />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Купить молоко' } });
    // toHaveValue проверяет новое значение поля ввода
    expect(input).toHaveValue('Купить молоко');
  });

  test('Вызывает onAddTask при нажатии кнопки', () => {
    const onAddTask = jest.fn(event => event.preventDefault());
    render(<TaskInput taskText="Купить молоко" onTextChange={jest.fn()} onAdd={onAddTask} />);
    fireEvent.click(screen.getByRole('button', { name: 'Добавить' }));
    // toHaveBeenCalledTimes проверяет число вызовов обработчика
    expect(onAddTask).toHaveBeenCalledTimes(1);
  });
});