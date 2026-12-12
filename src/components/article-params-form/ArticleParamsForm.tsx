import { clsx } from 'clsx';
import { useState, useRef, useCallback, type FormEvent } from 'react';
import {
  type ArticleStateType,
  defaultArticleState,
  fontFamilyOptions,
  fontColors,
  backgroundColors,
  contentWidthArr,
  fontSizeOptions,
  type OptionType,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import { useOutsideClickClose } from './hooks/useOutsideClickClose';

import type React from 'react';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  currentArticleState: ArticleStateType;
  onApply: (state: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  currentArticleState,
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [formState, setFormState] = useState<ArticleStateType>(currentArticleState);
  const paramsFormRef = useRef<HTMLDivElement | null>(null);

  const handleClose = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  useOutsideClickClose({
    isOpen: isSidebarOpen,
    rootRef: paramsFormRef,
    onClose: handleClose,
  });

  const handleToggle = (): void => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleChange = (
    field: keyof ArticleStateType
  ): ((value: OptionType) => void) => {
    return (value: OptionType) => {
      setFormState((prev) => ({ ...prev, [field]: value }));
    };
  };

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    onApply(formState);
  };

  const handleReset = (): void => {
    setFormState(defaultArticleState);
    onApply(defaultArticleState);
  };

  return (
    <div ref={paramsFormRef}>
      <ArrowButton isOpen={isSidebarOpen} onClick={handleToggle} />
      <aside
        className={clsx(styles.container, {
          [styles.container_open]: isSidebarOpen,
        })}
      >
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
          <Text as="h2" size={31} weight={800} uppercase>
            Задайте параметры
          </Text>
          <Select
            title="Шрифт"
            selected={formState.fontFamilyOption}
            options={fontFamilyOptions}
            onChange={handleChange('fontFamilyOption')}
          />
          <RadioGroup
            name="fontSize"
            title="Размер шрифта"
            selected={formState.fontSizeOption}
            options={fontSizeOptions}
            onChange={handleChange('fontSizeOption')}
          />
          <Select
            title="Цвет шрифта"
            selected={formState.fontColor}
            options={fontColors}
            onChange={handleChange('fontColor')}
          />
          <Separator />
          <Select
            title="Цвет фона"
            selected={formState.backgroundColor}
            options={backgroundColors}
            onChange={handleChange('backgroundColor')}
          />
          <Select
            title="Ширина контента"
            selected={formState.contentWidth}
            options={contentWidthArr}
            onChange={handleChange('contentWidth')}
          />
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </div>
  );
};
