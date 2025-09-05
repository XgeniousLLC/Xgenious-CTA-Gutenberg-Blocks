import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, RichText, InspectorControls, ColorPalette } from '@wordpress/block-editor';
import { 
    TextControl, 
    PanelBody, 
    ToggleControl, 
    Button, 
    ButtonGroup,
    GradientPicker,
    TabPanel,
    __experimentalInputControl as InputControl
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './style.scss';
import './editor.scss';

registerBlockType('xgenious/cta-inline', {
    edit: ({ attributes, setAttributes }) => {
        const { 
            title, 
            description, 
            showIcon, 
            icon, 
            buttons, 
            backgroundColor, 
            backgroundGradient, 
            useGradient, 
            textColor, 
            headingColor, 
            buttonBackgroundColor, 
            buttonTextColor, 
            buttonHoverBackgroundColor, 
            buttonHoverTextColor 
        } = attributes;
        
        const blockProps = useBlockProps();

        const addButton = () => {
            const newButtons = [...buttons, {
                text: 'New Button',
                url: '#',
                id: Date.now()
            }];
            setAttributes({ buttons: newButtons });
        };

        const removeButton = (index) => {
            const newButtons = buttons.filter((_, i) => i !== index);
            setAttributes({ buttons: newButtons });
        };

        const updateButton = (index, field, value) => {
            const newButtons = [...buttons];
            newButtons[index][field] = value;
            setAttributes({ buttons: newButtons });
        };

        const blockStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            color: textColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverBackgroundColor,
            '--button-hover-color': buttonHoverTextColor
        };

        const headingStyle = {
            color: headingColor
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title={__('Icon Settings', 'xgcta')} initialOpen={true}>
                        <ToggleControl
                            label={__('Show Icon', 'xgcta')}
                            checked={showIcon}
                            onChange={(value) => setAttributes({ showIcon: value })}
                        />
                        {showIcon && (
                            <TextControl
                                label={__('Icon (Emoji or Text)', 'xgcta')}
                                value={icon}
                                onChange={(value) => setAttributes({ icon: value })}
                                placeholder="🎯"
                            />
                        )}
                    </PanelBody>
                    
                    <PanelBody title={__('Background Settings', 'xgcta')} initialOpen={false}>
                        <ToggleControl
                            label={__('Use Gradient Background', 'xgcta')}
                            checked={useGradient}
                            onChange={(value) => setAttributes({ useGradient: value })}
                        />
                        {useGradient ? (
                            <GradientPicker
                                label={__('Background Gradient', 'xgcta')}
                                value={backgroundGradient}
                                onChange={(value) => setAttributes({ backgroundGradient: value })}
                            />
                        ) : (
                            <>
                                <p>{__('Background Color', 'xgcta')}</p>
                                <ColorPalette
                                    value={backgroundColor}
                                    onChange={(value) => setAttributes({ backgroundColor: value })}
                                />
                            </>
                        )}
                    </PanelBody>
                    
                    <PanelBody title={__('Text Colors', 'xgcta')} initialOpen={false}>
                        <p>{__('Heading Color', 'xgcta')}</p>
                        <ColorPalette
                            value={headingColor}
                            onChange={(value) => setAttributes({ headingColor: value })}
                        />
                        <p>{__('Description Text Color', 'xgcta')}</p>
                        <ColorPalette
                            value={textColor}
                            onChange={(value) => setAttributes({ textColor: value })}
                        />
                    </PanelBody>
                    
                    <PanelBody title={__('Button Settings', 'xgcta')} initialOpen={false}>
                        <TabPanel
                            tabs={[
                                { name: 'normal', title: 'Normal' },
                                { name: 'hover', title: 'Hover' }
                            ]}
                        >
                            {(tab) => (
                                <div>
                                    {tab.name === 'normal' ? (
                                        <>
                                            <p>{__('Button Background Color', 'xgcta')}</p>
                                            <ColorPalette
                                                value={buttonBackgroundColor}
                                                onChange={(value) => setAttributes({ buttonBackgroundColor: value })}
                                            />
                                            <p>{__('Button Text Color', 'xgcta')}</p>
                                            <ColorPalette
                                                value={buttonTextColor}
                                                onChange={(value) => setAttributes({ buttonTextColor: value })}
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <p>{__('Button Hover Background Color', 'xgcta')}</p>
                                            <ColorPalette
                                                value={buttonHoverBackgroundColor}
                                                onChange={(value) => setAttributes({ buttonHoverBackgroundColor: value })}
                                            />
                                            <p>{__('Button Hover Text Color', 'xgcta')}</p>
                                            <ColorPalette
                                                value={buttonHoverTextColor}
                                                onChange={(value) => setAttributes({ buttonHoverTextColor: value })}
                                            />
                                        </>
                                    )}
                                </div>
                            )}
                        </TabPanel>
                    </PanelBody>
                    
                    <PanelBody title={__('Buttons Management', 'xgcta')} initialOpen={false}>
                        {buttons.map((button, index) => (
                            <div key={button.id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
                                <h4>{__('Button', 'xgcta')} {index + 1}</h4>
                                <TextControl
                                    label={__('Button Text', 'xgcta')}
                                    value={button.text}
                                    onChange={(value) => updateButton(index, 'text', value)}
                                />
                                <TextControl
                                    label={__('Button URL', 'xgcta')}
                                    value={button.url}
                                    onChange={(value) => updateButton(index, 'url', value)}
                                />
                                {buttons.length > 1 && (
                                    <Button
                                        isDestructive
                                        onClick={() => removeButton(index)}
                                        style={{ marginTop: '10px' }}
                                    >
                                        {__('Remove Button', 'xgcta')}
                                    </Button>
                                )}
                            </div>
                        ))}
                        <Button
                            isPrimary
                            onClick={addButton}
                        >
                            {__('Add Button', 'xgcta')}
                        </Button>
                    </PanelBody>
                </InspectorControls>
                
                <div {...blockProps}>
                    <div className="cta-inline-box" style={blockStyle}>
                        <div className="cta-content">
                            {showIcon && (
                                <div className="cta-icon">
                                    <span>{icon}</span>
                                </div>
                            )}
                            <RichText
                                tagName="h3"
                                className="cta-title"
                                style={headingStyle}
                                value={title}
                                onChange={(value) => setAttributes({ title: value })}
                                placeholder={__('Enter title...', 'xgcta')}
                            />
                            <RichText
                                tagName="div"
                                className="cta-description"
                                style={{ color: textColor }}
                                value={description}
                                onChange={(value) => setAttributes({ description: value })}
                                placeholder={__('Enter description...', 'xgcta')}
                                multiline="p"
                                allowedFormats={['core/bold', 'core/italic', 'core/link']}
                                keepPlaceholderOnFocus={true}
                            />
                        </div>
                        <div className="cta-buttons">
                            {buttons.map((button, index) => (
                                <a 
                                    key={button.id} 
                                    href={button.url} 
                                    className="btn cta-button"
                                    onClick={(e) => e.preventDefault()}
                                >
                                    {button.text}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        );
    },
    save: ({ attributes }) => {
        const { 
            title, 
            description, 
            showIcon, 
            icon, 
            buttons, 
            backgroundColor, 
            backgroundGradient, 
            useGradient, 
            textColor, 
            headingColor, 
            buttonBackgroundColor, 
            buttonTextColor, 
            buttonHoverBackgroundColor, 
            buttonHoverTextColor 
        } = attributes;
        
        const blockProps = useBlockProps.save();

        const blockStyle = {
            background: useGradient ? backgroundGradient : backgroundColor,
            color: textColor,
            '--button-bg': buttonBackgroundColor,
            '--button-color': buttonTextColor,
            '--button-hover-bg': buttonHoverBackgroundColor,
            '--button-hover-color': buttonHoverTextColor
        };

        const headingStyle = {
            color: headingColor
        };

        const descriptionStyle = {
            color: textColor
        };

        return (
            <div {...blockProps}>
                <div className="cta-inline-box" style={blockStyle}>
                    <div className="cta-content">
                        {showIcon && (
                            <div className="cta-icon">
                                <span>{icon}</span>
                            </div>
                        )}
                        <h3 className="cta-title" style={headingStyle}>{title}</h3>
                        <RichText.Content 
                            tagName="div"
                            className="cta-description" 
                            style={descriptionStyle}
                            value={description || "<p>Capture your share of the $20 billion Middle East on-demand services market. Don't wait for tomorrow's competition.</p>"}
                        />
                    </div>
                    <div className="cta-buttons">
                        {buttons.map((button, index) => (
                            <a 
                                key={button.id} 
                                href={button.url} 
                                className="btn cta-button"
                            >
                                {button.text}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        );
    }
});