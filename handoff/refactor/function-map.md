# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,724、ページの関数の一番上の関数 1,823、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25066 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33265 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32283 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26486 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6001 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34188 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24810 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27941 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30068 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15133 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37050 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18518 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27156 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23895 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9987 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21201 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35339 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22888 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21973 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18741 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12511 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23687 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31876 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28370 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19305 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35034 | 146 | tools | 0480-tools-1.js |
| revShells | 17997 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18261 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5297 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15837 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12681 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1945 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2940 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1766 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11729 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1952 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2445 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28551 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9095 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2907 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28664 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32155 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1949 | 61 | 2 | keepLine, releaseKept |
| histSel | 1926 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1954 | 8 | 2 | liveCell, liveCellOff |
| page | 2236 | 8 | 2 | setPage, settingsChanged |
| sugData | 13873 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1928 | 5 | 2 | memAdd, memOp |
| backupTip | 39250 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1926 | 4 | 2 | closeNews, showNews |
| fromBand | 1955 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5923 | 4 | 2 | commit, commitWork |
| stopping | 5923 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39315 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1926 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1954 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2025 | 2 | 2 | autoFold, foldKeys |
| refitT | 915 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1001 | 1 | 2 | openSettings, saveSettings |
| livePending | 1953 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3739 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5923 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13194 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13873 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37944 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38558 | 1 | 2 | fileSaved, saveText |
| S | 964 | 81 | 1 | openSettings |
| NF | 1033 | 46 | 1 | applyNumFmt |
| commaMode | 1033 | 31 | 1 | applyNumFmt |
| engineReady | 3739 | 13 | 1 | tryEngine |
| ansNos | 1784 | 10 | 1 | setAnsNos |
| PRO | 1324 | 6 | 1 | proChanged |
| dualKeys | 2445 | 6 | 1 | applyDualKeys |
| keysFolded | 2489 | 6 | 1 | foldKeys |
| rpnKeys | 2400 | 5 | 1 | buildKeypad |
| histTouching | 1968 | 4 | 1 | histTouchEnd |
| digitsSeen | 29484 | 4 | 1 | digitsMark |
| histReveal | 1958 | 3 | 1 | revealHistLine |
| pinch | 2085 | 3 | 1 | bindPinch |
| engineName | 37456 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1953 | 2 | 1 | showPreview |
| progEl | 2617 | 2 | 1 | progBand |
| rpnEl | 2817 | 2 | 1 | rpnPaint |
| previewTimer | 3739 | 2 | 1 | exprChanged |
| busyTimer | 5923 | 2 | 1 | commitWork |
| flashTimer | 6294 | 2 | 1 | flashRecorded |
| iRad | 16251 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 893 | 1 | — | 0040-settings.js |
| clampText | 894 | 1 | — | 0040-settings.js |
| textFactor | 895 | 1 | — | 0040-settings.js |
| textScale | 896 | 1 | — | 0040-settings.js |
| histScale | 897 | 1 | — | 0040-settings.js |
| wrapMode | 905 | 1 | — | 0040-settings.js |
| wrapChars | 906 | 1 | — | 0040-settings.js |
| applyWrap | 907 | 5 | — | 0040-settings.js |
| applyTextSize | 916 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 932 | 5 | refitT | 0040-settings.js |
| setTextFactor | 939 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1015 | 4 | — | 0050-number-format.js |
| localeFormat | 1022 | 11 | — | 0050-number-format.js |
| groupLike | 1040 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1055 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1097 | 14 | — | 0050-number-format.js |
| isDigit | 1111 | 1 | — | 0050-number-format.js |
| dotInComma | 1113 | 1 | — | 0050-number-format.js |
| ungroupDots | 1119 | 5 | — | 0050-number-format.js |
| unApart | 1127 | 1 | — | 0050-number-format.js |
| toInternal | 1128 | 12 | — | 0050-number-format.js |
| basedPoint | 1141 | 1 | — | 0050-number-format.js |
| toDisplay | 1146 | 1 | — | 0050-number-format.js |
| answerDisplay | 1148 | 1 | — | 0050-number-format.js |
| withSigns | 1149 | 7 | — | 0050-number-format.js |
| displayed | 1156 | 8 | — | 0050-number-format.js |
| mathSource | 1181 | 13 | — | 0050-number-format.js |
| commaMath | 1195 | 17 | — | 0050-number-format.js |
| decSign | 1213 | 1 | — | 0050-number-format.js |
| digitSpaces | 1225 | 27 | — | 0050-number-format.js |
| groupedRun | 1255 | 11 | — | 0050-number-format.js |
| barsProblem | 1269 | 5 | — | 0050-number-format.js |
| formatProblem | 1275 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1325 | 8 | — | 0060-pro.js |
| proOffered | 1333 | 1 | — | 0060-pro.js |
| hasPro | 1334 | 1 | — | 0060-pro.js |
| proGate | 1405 | 6 | — | 0060-pro.js |
| maxPrecision | 1411 | 1 | — | 0060-pro.js |
| try3dLeft | 1421 | 4 | — | 0060-pro.js |
| can3d | 1425 | 1 | — | 0060-pro.js |
| may3d | 1427 | 1 | — | 0060-pro.js |
| open3dOk | 1429 | 6 | — | 0060-pro.js |
| startTry3d | 1435 | 6 | — | 0060-pro.js |
| endTry3d | 1442 | 7 | — | 0060-pro.js |
| showTry3d | 1449 | 1 | — | 0060-pro.js |
| trycadLeft | 1454 | 1 | — | 0060-pro.js |
| trycadMark | 1458 | 1 | — | 0060-pro.js |
| trycadWasOn | 1459 | 1 | — | 0060-pro.js |
| cadOk | 1460 | 12 | — | 0060-pro.js |
| endTrycad | 1472 | 6 | — | 0060-pro.js |
| left3d | 1480 | 6 | — | 0060-pro.js |
| reviewApi | 1510 | 4 | — | 0060-pro.js |
| reviewRec | 1514 | 1 | — | 0060-pro.js |
| installTime | 1522 | 6 | — | 0060-pro.js |
| reviewWhy | 1529 | 22 | — | 0060-pro.js |
| reviewMoment | 1552 | 6 | — | 0060-pro.js |
| askReview | 1558 | 6 | — | 0060-pro.js |
| reviewNote | 1564 | 1 | — | 0060-pro.js |
| noteUse | 1570 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1575 | 9 | — | 0060-pro.js |
| reviewDone | 1585 | 7 | — | 0060-pro.js |
| decimalsOnly | 1599 | 1 | — | 0060-pro.js |
| withFraction | 1601 | 1 | — | 0060-pro.js |
| optsFor | 1602 | 4 | — | 0060-pro.js |
| addNotes | 1609 | 4 | — | 0060-pro.js |
| exactBeside | 1616 | 4 | — | 0060-pro.js |
| plainerForms | 1620 | 19 | — | 0060-pro.js |
| engineOpts | 1639 | 7 | — | 0060-pro.js |
| timeLimit | 1671 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1689 | 14 | — | 0070-history.js |
| histLineCheck | 1731 | 16 | — | 0070-history.js |
| validAnsNo | 1747 | 1 | — | 0070-history.js |
| histNoOf | 1765 | 1 | — | 0070-history.js |
| numberLines | 1768 | 6 | histNo | 0070-history.js |
| ansSkip | 1783 | 1 | — | 0070-history.js |
| setAnsNos | 1792 | 4 | ansNos | 0070-history.js |
| ansOf | 1798 | 13 | — | 0070-history.js |
| ansFollowHistory | 1813 | 9 | — | 0070-history.js |
| ansOfNow | 1823 | 7 | — | 0070-history.js |
| keepAsAns | 1832 | 15 | — | 0070-history.js |
| ansAgain | 1847 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1870 | 6 | — | 0070-history.js |
| ansNowAt | 1877 | 6 | — | 0070-history.js |
| toAsk | 1898 | 1 | — | 0070-history.js |
| askUses | 1899 | 16 | — | 0070-history.js |
| saveHistoryNow | 1916 | 1 | — | 0070-history.js |
| trimHistory | 1919 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1979 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1985 | 1 | — | 0080-elements-1.js |
| histUser | 1986 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1987 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2013 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2028 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2039 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2061 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2067 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2086 | 1 | — | 0080-elements-1.js |
| pinchApply | 2089 | 9 | — | 0080-elements-1.js |
| freezeLong | 2102 | 9 | — | 0080-elements-1.js |
| thawLong | 2111 | 1 | — | 0080-elements-1.js |
| bindPinch | 2112 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2222 | 1 | — | 0080-elements-1.js |
| makeKey | 2261 | 46 | — | 0080-elements-1.js |
| bindPress | 2310 | 25 | — | 0080-elements-1.js |
| openVarPop | 2338 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2350 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2356 | 1 | — | 0080-elements-1.js |
| symPage | 2360 | 23 | — | 0080-elements-1.js |
| symFields | 2384 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2401 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2447 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2470 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2471 | 12 | — | 0080-elements-1.js |
| foldKeys | 2490 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2506 | 35 | — | 0080-elements-1.js |
| setPage | 2541 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2554 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2567 | 9 | — | 0080-elements-1.js |
| progOn | 2587 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2588 | 4 | — | 0080-elements-1.js |
| progType | 2593 | 7 | — | 0080-elements-1.js |
| progInt | 2601 | 5 | — | 0080-elements-1.js |
| progParts | 2606 | 11 | — | 0080-elements-1.js |
| progBand | 2618 | 10 | progEl | 0080-elements-1.js |
| progSave | 2628 | 1 | — | 0080-elements-1.js |
| rpnClean | 2644 | 10 | — | 0080-elements-1.js |
| rpnItem | 2655 | 8 | — | 0080-elements-1.js |
| rpnLine | 2664 | 1 | — | 0080-elements-1.js |
| rpnFill | 2666 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2673 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2680 | 1 | — | 0080-elements-1.js |
| rpnSave | 2682 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2683 | 1 | — | 0080-elements-1.js |
| rpnKey | 2687 | 7 | — | 0080-elements-1.js |
| rpnArg | 2697 | 14 | — | 0080-elements-1.js |
| rpnWork | 2714 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2724 | 1 | — | 0080-elements-1.js |
| rpnTake | 2725 | 16 | — | 0080-elements-1.js |
| rpnOp | 2741 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2766 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2777 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2788 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2794 | 7 | — | 0080-elements-1.js |
| rpnShown | 2805 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2818 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2847 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2850 | 6 | — | 0080-elements-1.js |
| progRefresh | 2857 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2862 | 37 | — | 0080-elements-1.js |
| offerUndo | 2908 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2913 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2931 | 6 | — | 0080-elements-1.js |
| nfOpts | 2941 | 1 | — | 0080-elements-1.js |
| tgt | 2945 | 1 | — | 0080-elements-1.js |
| boxed | 2945 | 1 | — | 0080-elements-1.js |
| targetChanged | 2948 | 1 | — | 0080-elements-1.js |
| boxSelected | 2950 | 1 | — | 0080-elements-1.js |
| stepOver | 2952 | 1 | — | 0080-elements-1.js |
| insert | 2953 | 34 | — | 0080-elements-1.js |
| naturalKey | 2992 | 17 | — | 0080-elements-1.js |
| naturalMove | 3011 | 11 | — | 0080-elements-1.js |
| mlOn | 3030 | 1 | — | 0080-elements-1.js |
| mlSetup | 3041 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3072 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3074 | 1 | — | 0080-elements-1.js |
| mlFromField | 3078 | 22 | — | 0080-elements-1.js |
| mlPlain | 3100 | 5 | — | 0080-elements-1.js |
| mlChanged | 3107 | 9 | — | 0080-elements-1.js |
| mlText | 3116 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3117 | 2 | — | 0080-elements-1.js |
| mlWords | 3120 | 5 | — | 0080-elements-1.js |
| mlInsert | 3126 | 14 | — | 0080-elements-1.js |
| mlAction | 3141 | 8 | — | 0080-elements-1.js |
| action | 3149 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3239 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3358 | 14 | — | 0080-elements-1.js |
| autosize | 3372 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3394 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3401 | 15 | — | 0080-elements-1.js |
| revealX | 3416 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3439 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3474 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3475 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3511 | 1 | — | 0086-key-modes.js |
| kmParen | 3513 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3519 | 5 | — | 0086-key-modes.js |
| kmBuild | 3524 | 12 | — | 0086-key-modes.js |
| firstModes | 3545 | 5 | — | 0086-key-modes.js |
| kmTitle | 3558 | 1 | — | 0086-key-modes.js |
| kmChoose | 3559 | 5 | — | 0086-key-modes.js |
| kmSet | 3564 | 4 | — | 0086-key-modes.js |
| kmSync | 3569 | 23 | — | 0086-key-modes.js |
| kmLeave | 3593 | 1 | — | 0086-key-modes.js |
| focusExpr | 3594 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3608 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3628 | 9 | — | 0090-elements-2.js |
| givenExpr | 3644 | 60 | — | 0090-elements-2.js |
| stopped | 3705 | 1 | — | 0090-elements-2.js |
| partOnly | 3707 | 14 | — | 0090-elements-2.js |
| leftOver | 3722 | 4 | — | 0090-elements-2.js |
| normalizeField | 3729 | 7 | — | 0090-elements-2.js |
| draftNow | 3741 | 1 | — | 0090-elements-2.js |
| noteField | 3746 | 9 | — | 0090-elements-2.js |
| stepField | 3755 | 13 | — | 0090-elements-2.js |
| syncTyping | 3807 | 1 | — | 0090-elements-2.js |
| widthsNow | 3811 | 1 | — | 0090-elements-2.js |
| exprChanged | 3814 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3838 | 1 | — | 0090-elements-2.js |
| asRead | 3839 | 1 | — | 0090-elements-2.js |
| treeProblem | 3847 | 28 | — | 0090-elements-2.js |
| isOpen | 3876 | 1 | — | 0090-elements-2.js |
| updateMathView | 3880 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3913 | 9 | — | 0090-elements-2.js |
| mathMarks | 3925 | 9 | — | 0090-elements-2.js |
| naturalSource | 3940 | 8 | — | 0090-elements-2.js |
| revealAt | 3948 | 10 | — | 0090-elements-2.js |
| revealIn | 3959 | 5 | — | 0090-elements-2.js |
| inputNotes | 4010 | 72 | — | 0090-elements-2.js |
| withNotes | 4084 | 10 | — | 0090-elements-2.js |
| previewFor | 4096 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4121 | 9 | — | 0090-elements-2.js |
| previewRefs | 4133 | 9 | — | 0090-elements-2.js |
| stopPreview | 4144 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4145 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4184 | 17 | — | 0090-elements-2.js |
| resultOf | 4203 | 1 | — | 0090-elements-2.js |
| shownText | 4204 | 6 | — | 0090-elements-2.js |
| displayResult | 4210 | 7 | — | 0090-elements-2.js |
| typedAgain | 4221 | 5 | — | 0090-elements-2.js |
| copyResultText | 4226 | 5 | — | 0090-elements-2.js |
| latexOf | 4234 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4268 | 20 | — | 0090-elements-2.js |
| ungroupText | 4290 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4296 | 4 | — | 0090-elements-2.js |
| resultText | 4300 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4311 | 40 | — | 0090-elements-2.js |
| supText | 4364 | 1 | — | 0090-elements-2.js |
| topApprox | 4366 | 13 | — | 0090-elements-2.js |
| answerWords | 4382 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4390 | 1 | — | 0090-elements-2.js |
| solved | 4391 | 1 | — | 0090-elements-2.js |
| resultLines | 4400 | 7 | — | 0090-elements-2.js |
| hasUnits | 4408 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4416 | 7 | — | 0090-elements-2.js |
| numberNodes | 4426 | 41 | — | 0090-elements-2.js |
| plainInto | 4468 | 14 | — | 0090-elements-2.js |
| groupText | 4488 | 14 | — | 0090-elements-2.js |
| mathWords | 4506 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4570 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4601 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4638 | 13 | — | 0090-elements-2.js |
| showResult | 4652 | 9 | — | 0090-elements-2.js |
| nearFit | 4661 | 12 | — | 0090-elements-2.js |
| showOnly | 4673 | 20 | — | 0090-elements-2.js |
| showReply | 4693 | 1 | — | 0090-elements-2.js |
| fitLines | 4696 | 37 | — | 0090-elements-2.js |
| isMathWord | 4736 | 1 | — | 0090-elements-2.js |
| mathResult | 4739 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4954 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4955 | 6 | — | 0090-elements-2.js |
| argName | 5041 | 8 | — | 0090-elements-2.js |
| argNames | 5049 | 1 | — | 0090-elements-2.js |
| kindText | 5050 | 7 | — | 0090-elements-2.js |
| localMessage | 5059 | 16 | — | 0090-elements-2.js |
| sayable | 5083 | 1 | — | 0090-elements-2.js |
| POLE | 5084 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5085 | 1 | — | 0090-elements-2.js |
| typedCall | 5087 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5091 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5102 | 1 | — | 0100-giac-1.js |
| casKind | 5106 | 4 | — | 0100-giac-1.js |
| lateReply | 5110 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5112 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5125 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5126 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5136 | 7 | — | 0100-giac-1.js |
| casHint | 5144 | 13 | — | 0100-giac-1.js |
| casLoad | 5160 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5164 | 9 | — | 0100-giac-1.js |
| casFailText | 5175 | 1 | — | 0100-giac-1.js |
| casPlain | 5182 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5183 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5188 | 6 | — | 0100-giac-1.js |
| casChecks | 5197 | 1 | — | 0100-giac-1.js |
| casSame | 5198 | 1 | — | 0100-giac-1.js |
| casClose | 5198 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5199 | 1 | — | 0100-giac-1.js |
| casCheck | 5199 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5206 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5236 | 21 | — | 0100-giac-1.js |
| casAngled | 5262 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5268 | 16 | — | 0100-giac-1.js |
| casSigned | 5287 | 9 | — | 0100-giac-1.js |
| casTry | 5297 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5445 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5468 | 65 | — | 0100-giac-1.js |
| whyNone | 5534 | 6 | — | 0100-giac-1.js |
| topArgs | 5541 | 10 | — | 0100-giac-1.js |
| orderNote | 5553 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5556 | 1 | — | 0100-giac-1.js |
| engineForm | 5557 | 1 | — | 0100-giac-1.js |
| exactAgain | 5568 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5579 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5617 | 15 | — | 0100-giac-1.js |
| quantityName | 5632 | 1 | — | 0100-giac-1.js |
| dimText | 5634 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5646 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5656 | 11 | — | 0100-giac-1.js |
| targetOf | 5668 | 19 | — | 0100-giac-1.js |
| dimSum | 5688 | 1 | — | 0100-giac-1.js |
| powersOf | 5689 | 1 | — | 0100-giac-1.js |
| sourceOf | 5691 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5710 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5711 | 1 | — | 0100-giac-1.js |
| otherKind | 5712 | 1 | — | 0100-giac-1.js |
| nearKind | 5715 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5773 | 25 | — | 0100-giac-1.js |
| showPreview | 5806 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5818 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5819 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5820 | 39 | — | 0100-giac-1.js |
| inchHint | 5862 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5876 | 1 | — | 0100-giac-1.js |
| symbolNote | 5879 | 21 | — | 0100-giac-1.js |
| inNote | 5901 | 4 | — | 0100-giac-1.js |
| inchNote | 5905 | 10 | — | 0100-giac-1.js |
| cutMessage | 5916 | 6 | — | 0100-giac-1.js |
| STARTING | 5923 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5938 | 1 | — | 0100-giac-1.js |
| fieldStep | 5939 | 1 | — | 0100-giac-1.js |
| later | 5940 | 1 | — | 0100-giac-1.js |
| waits | 5941 | 1 | — | 0100-giac-1.js |
| commit | 5962 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5981 | 5 | — | 0100-giac-1.js |
| unanswered | 5988 | 7 | — | 0100-giac-1.js |
| exactCame | 5998 | 3 | — | 0100-giac-1.js |
| commitWork | 6001 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6286 | 1 | — | 0100-giac-1.js |
| keptStale | 6287 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6291 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6295 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6306 | 11 | — | 0100-giac-1.js |
| keepLine | 6317 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6358 | 20 | — | 0100-giac-1.js |
| releaseKept | 6380 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6412 | 1 | — | 0100-giac-1.js |
| keptCut | 6419 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6470 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6495 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6528 | 16 | — | 0100-giac-1.js |
| definitionKept | 6546 | 23 | — | 0100-giac-1.js |
| definitionMade | 6569 | 11 | — | 0100-giac-1.js |
| setInput | 6580 | 12 | — | 0100-giac-1.js |
| hasAns | 6598 | 1 | — | 0110-giac-2.js |
| ansResolved | 6599 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6620 | 7 | — | 0110-giac-2.js |
| announce | 6652 | 7 | — | 0110-giac-2.js |
| formBoxes | 6685 | 1 | — | 0110-giac-2.js |
| cfRow | 6687 | 1 | — | 0110-giac-2.js |
| cfCol | 6688 | 1 | — | 0110-giac-2.js |
| cfOp | 6689 | 1 | — | 0110-giac-2.js |
| cfBig | 6690 | 1 | — | 0110-giac-2.js |
| cfT | 6691 | 1 | — | 0110-giac-2.js |
| cfLbl | 6692 | 1 | — | 0110-giac-2.js |
| textWidth | 6792 | 1 | — | 0110-giac-2.js |
| cfTeX | 6794 | 1 | — | 0110-giac-2.js |
| renderTeX | 6795 | 4 | — | 0110-giac-2.js |
| scanBox | 6803 | 11 | — | 0110-giac-2.js |
| boxText | 6815 | 5 | — | 0110-giac-2.js |
| asUnknown | 6823 | 5 | — | 0110-giac-2.js |
| formUnknown | 6831 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6833 | 9 | — | 0110-giac-2.js |
| formVar | 6843 | 5 | — | 0110-giac-2.js |
| formValue | 6848 | 10 | — | 0110-giac-2.js |
| eqNames | 6859 | 4 | — | 0110-giac-2.js |
| countEq | 6863 | 1 | — | 0110-giac-2.js |
| formProblems | 6865 | 36 | — | 0110-giac-2.js |
| formMissing | 6902 | 9 | — | 0110-giac-2.js |
| openForm | 6912 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7035 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7097 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7121 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7171 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7175 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7210 | 7 | — | 0110-giac-2.js |
| showCellPos | 7217 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7222 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7251 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7261 | 1 | — | 0110-giac-2.js |
| buildEquations | 7262 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7296 | 2 | — | 0110-giac-2.js |
| removeEquation | 7298 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7309 | 6 | — | 0110-giac-2.js |
| eqSide | 7316 | 5 | — | 0110-giac-2.js |
| solveExpr | 7321 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7335 | 4 | — | 0110-giac-2.js |
| closeForm | 7339 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7351 | 4 | — | 0110-giac-2.js |
| focusBox | 7358 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7367 | 11 | — | 0110-giac-2.js |
| formEnter | 7381 | 17 | — | 0110-giac-2.js |
| formChanged | 7398 | 68 | — | 0110-giac-2.js |
| revealResult | 7470 | 14 | — | 0110-giac-2.js |
| formInsert | 7485 | 17 | — | 0110-giac-2.js |
| formCalculate | 7502 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7535 | 8 | — | 0110-giac-2.js |
| formRestore | 7543 | 8 | — | 0110-giac-2.js |
| formRemember | 7552 | 19 | — | 0110-giac-2.js |
| keepDraft | 7574 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7579 | 5 | — | 0110-giac-2.js |
| formStep | 7585 | 14 | — | 0110-giac-2.js |
| formClear | 7599 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7610 | 23 | — | 0110-giac-2.js |
| matrixCells | 7634 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7644 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7657 | 8 | — | 0110-giac-2.js |
| tableIn | 7674 | 18 | — | 0110-giac-2.js |
| splitRow | 7692 | 1 | — | 0110-giac-2.js |
| pasteValue | 7708 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7716 | 10 | — | 0110-giac-2.js |
| pastedValues | 7727 | 7 | — | 0110-giac-2.js |
| pastedCells | 7735 | 8 | — | 0110-giac-2.js |
| pasteText | 7745 | 6 | — | 0110-giac-2.js |
| clipApi | 7754 | 1 | — | 0110-giac-2.js |
| clipShow | 7757 | 4 | — | 0110-giac-2.js |
| clipLook | 7761 | 8 | — | 0110-giac-2.js |
| clipPaste | 7769 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7782 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7851 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7860 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7889 | 27 | — | 0110-giac-2.js |
| parseBlock | 7917 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7931 | 21 | — | 0110-giac-2.js |
| formPaste | 7952 | 28 | — | 0110-giac-2.js |
| splitTop | 7982 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7993 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8036 | 9 | — | 0110-giac-2.js |
| hasX | 8051 | 1 | — | 0110-giac-2.js |
| r6 | 8052 | 1 | — | 0110-giac-2.js |
| eqVars | 8053 | 4 | — | 0110-giac-2.js |
| formGraphable | 8057 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8077 | 12 | — | 0110-giac-2.js |
| around | 8089 | 1 | — | 0110-giac-2.js |
| pairText | 8091 | 1 | — | 0110-giac-2.js |
| formGraph | 8092 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8176 | 11 | — | 0120-giac-3.js |
| plotSystem | 8188 | 15 | — | 0120-giac-3.js |
| matrixRows | 8214 | 15 | — | 0120-giac-3.js |
| graphRoute | 8229 | 39 | — | 0120-giac-3.js |
| graphOf | 8268 | 23 | — | 0120-giac-3.js |
| graphLabel | 8292 | 2 | — | 0120-giac-3.js |
| plottable | 8299 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8308 | 1 | — | 0120-giac-3.js |
| beforeClose | 8310 | 4 | — | 0120-giac-3.js |
| selectBox | 8316 | 17 | — | 0120-giac-3.js |
| firstPart | 8335 | 1 | — | 0120-giac-3.js |
| referenceParts | 8349 | 1 | — | 0120-giac-3.js |
| referenceText | 8350 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8351 | 1 | — | 0120-giac-3.js |
| lineRefs | 8353 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8354 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8381 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8403 | 1 | — | 0120-giac-3.js |
| asValue | 8406 | 1 | — | 0120-giac-3.js |
| refsPut | 8408 | 23 | — | 0120-giac-3.js |
| putAns | 8437 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8448 | 1 | — | 0120-giac-3.js |
| isOwnName | 8459 | 1 | — | 0120-giac-3.js |
| ansApart | 8460 | 1 | — | 0120-giac-3.js |
| ansFixed | 8461 | 12 | — | 0120-giac-3.js |
| ansNot | 8473 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8487 | 1 | — | 0120-giac-3.js |
| hasConstant | 8520 | 4 | — | 0120-giac-3.js |
| rowValue | 8525 | 9 | — | 0120-giac-3.js |
| wrapValue | 8539 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8542 | 7 | — | 0120-giac-3.js |
| roundHowText | 8550 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8556 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8562 | 1 | — | 0120-giac-3.js |
| sureZeros | 8567 | 6 | — | 0120-giac-3.js |
| endsOf | 8574 | 4 | — | 0120-giac-3.js |
| farFrom | 8579 | 8 | — | 0120-giac-3.js |
| halfUlp | 8588 | 1 | — | 0120-giac-3.js |
| keptValue | 8596 | 11 | — | 0120-giac-3.js |
| applyUnc | 8609 | 1 | — | 0120-giac-3.js |
| settlePM | 8614 | 1 | — | 0120-giac-3.js |
| settleUnc | 8619 | 24 | — | 0120-giac-3.js |
| pmRight | 8660 | 1 | — | 0120-giac-3.js |
| lossKind | 8661 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8676 | 1 | — | 0120-giac-3.js |
| lossFound | 8680 | 18 | — | 0120-giac-3.js |
| settleLoss | 8700 | 35 | — | 0120-giac-3.js |
| lossPreview | 8737 | 6 | — | 0120-giac-3.js |
| decParts | 8745 | 1 | — | 0120-giac-3.js |
| sigDigits | 8747 | 1 | — | 0120-giac-3.js |
| roundSig | 8749 | 1 | — | 0120-giac-3.js |
| decAgree | 8751 | 1 | — | 0120-giac-3.js |
| curPrecision | 8753 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8757 | 1 | — | 0120-giac-3.js |
| ansBack | 8773 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8790 | 1 | — | 0120-giac-3.js |
| bigGet | 8796 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8799 | 1 | — | 0120-giac-3.js |
| bigTried | 8800 | 1 | — | 0120-giac-3.js |
| hpGet | 8801 | 1 | — | 0120-giac-3.js |
| selUnc | 8805 | 5 | — | 0120-giac-3.js |
| lineUsable | 8811 | 1 | — | 0120-giac-3.js |
| refApprox | 8813 | 7 | — | 0120-giac-3.js |
| refineRefs | 8824 | 36 | — | 0120-giac-3.js |
| askExact | 8870 | 8 | — | 0120-giac-3.js |
| askValue | 8878 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8894 | 23 | — | 0120-giac-3.js |
| knowSure | 8919 | 26 | — | 0120-giac-3.js |
| sureRefs | 8946 | 6 | — | 0120-giac-3.js |
| lineAgain | 8957 | 1 | — | 0120-giac-3.js |
| ungrouped | 8958 | 1 | — | 0120-giac-3.js |
| bigExact | 8959 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9000 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9012 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9018 | 4 | — | 0120-giac-3.js |
| insertResult | 9023 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9062 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9071 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9073 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9079 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9080 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9088 | 1 | — | 0120-giac-3.js |
| renderHistory | 9096 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9135 | 6 | — | 0120-giac-3.js |
| drawOlder | 9141 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9159 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9163 | 12 | — | 0120-giac-3.js |
| historyItem | 9176 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9239 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9265 | 16 | — | 0120-giac-3.js |
| oneItems | 9288 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9289 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9290 | 11 | — | 0120-giac-3.js |
| oneLines | 9301 | 14 | — | 0120-giac-3.js |
| edgeFade | 9317 | 6 | — | 0120-giac-3.js |
| fadeSel | 9327 | 1 | — | 0120-giac-3.js |
| fadesIn | 9328 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9341 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9354 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9385 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9437 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9438 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9446 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9481 | 1 | — | 0120-giac-3.js |
| historyMenu | 9482 | 93 | — | 0120-giac-3.js |
| functionOfX | 9577 | 8 | — | 0120-giac-3.js |
| outerParens | 9586 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9601 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9660 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9670 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9682 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9697 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9702 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9715 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9717 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9730 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9733 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9754 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9760 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9761 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9768 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9798 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9799 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9803 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9821 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9939 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9987 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10178 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10240 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10275 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10296 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11410 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11424 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11427 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11434 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11451 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11455 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11456 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11468 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11478 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11540 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11580 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11713 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11755 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11762 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11763 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11775 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11776 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11777 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11778 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11784 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11810 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11824 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11831 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11847 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11916 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11958 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11967 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11976 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11985 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11995 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12011 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12019 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12025 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12041 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12046 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12058 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12059 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12061 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12064 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12070 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12083 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12084 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12086 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12093 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12114 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12125 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12136 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12157 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12167 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12177 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12184 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12192 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12193 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12242 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12246 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12256 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12305 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12323 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12324 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12325 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12326 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12329 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12334 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12341 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12344 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12357 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12359 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12370 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12378 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12406 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12408 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12422 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12438 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12472 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12486 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12493 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12494 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12506 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12511 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12673 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12683 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12701 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12710 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12731 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12737 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12758 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12764 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12774 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12789 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12822 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12827 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12866 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12896 | 4 | — | 0150-a-line-of-the.js |
| layers | 12900 | 17 | — | 0150-a-line-of-the.js |
| panel | 12919 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12964 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13039 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13070 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13087 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13138 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13168 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13195 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13200 | 14 | — | 0160-examples.js |
| runStarter | 13214 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13224 | 1 | — | 0160-examples.js |
| useExample | 13366 | 4 | — | 0160-examples.js |
| openExamples | 13370 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13406 | 8 | — | 0170-catalogs.js |
| readCatalog | 13421 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13487 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13495 | 7 | — | 0170-catalogs.js |
| catName | 13543 | 1 | — | 0170-catalogs.js |
| openCatalog | 13713 | 67 | — | 0170-catalogs.js |
| localName | 13785 | 8 | — | 0170-catalogs.js |
| catalogRow | 13793 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13833 | 6 | — | 0170-catalogs.js |
| argSep | 13841 | 1 | — | 0170-catalogs.js |
| syntaxText | 13842 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13853 | 4 | — | 0170-catalogs.js |
| useItem | 13857 | 5 | — | 0170-catalogs.js |
| unitText | 13900 | 5 | — | 0170-catalogs.js |
| loadSugData | 13905 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13912 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13940 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13956 | 15 | — | 0170-catalogs.js |
| unitsIn | 13973 | 14 | — | 0170-catalogs.js |
| unitNote | 13987 | 1 | — | 0170-catalogs.js |
| conversionChips | 14027 | 13 | — | 0170-catalogs.js |
| nameChips | 14042 | 40 | — | 0170-catalogs.js |
| unitCategory | 14083 | 4 | — | 0170-catalogs.js |
| showSuggest | 14087 | 11 | — | 0170-catalogs.js |
| applySuggest | 14099 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14126 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14168 | 62 | — | 0170-catalogs.js |
| argContext | 14236 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14254 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14291 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14323 | 1 | — | 0180-plot.js |
| topParts | 14325 | 12 | — | 0180-plot.js |
| topEquals | 14338 | 9 | — | 0180-plot.js |
| polarText | 14348 | 1 | — | 0180-plot.js |
| lineItems | 14350 | 28 | — | 0180-plot.js |
| equal2dKey | 14382 | 1 | — | 0180-plot.js |
| equal2dFor | 14383 | 9 | — | 0180-plot.js |
| plotItems | 14392 | 7 | — | 0180-plot.js |
| itemDefines | 14402 | 1 | — | 0180-plot.js |
| boxKind | 14417 | 1 | — | 0180-plot.js |
| tRange | 14419 | 1 | — | 0180-plot.js |
| sampleCurve | 14421 | 28 | — | 0180-plot.js |
| marchCells | 14451 | 48 | — | 0180-plot.js |
| gridAxis | 14499 | 1 | — | 0180-plot.js |
| computeImplicit | 14501 | 50 | — | 0180-plot.js |
| implicitWindow | 14552 | 8 | — | 0180-plot.js |
| shownExpr | 14563 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14575 | 1 | — | 0190-sliders.js |
| fkLetters | 14578 | 4 | — | 0190-sliders.js |
| sliderLetters | 14582 | 10 | — | 0190-sliders.js |
| withSliders | 14593 | 4 | — | 0190-sliders.js |
| sliderOf | 14600 | 9 | — | 0190-sliders.js |
| sliderSet | 14609 | 5 | — | 0190-sliders.js |
| sliderValues | 14614 | 5 | — | 0190-sliders.js |
| sliderShown | 14619 | 1 | — | 0190-sliders.js |
| sliderBox | 14622 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14750 | 22 | — | 0190-sliders.js |
| sliderGif | 14774 | 39 | — | 0190-sliders.js |
| frameWithBand | 14814 | 12 | — | 0190-sliders.js |
| closedCurve | 14828 | 6 | — | 0190-sliders.js |
| selfCrossings | 14840 | 35 | — | 0190-sliders.js |
| crossesItself | 14875 | 40 | — | 0190-sliders.js |
| polarCover | 14924 | 42 | — | 0190-sliders.js |
| overlapShare | 14966 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15006 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15037 | 1 | — | 0190-sliders.js |
| curveValue | 15038 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15059 | 23 | — | 0190-sliders.js |
| computeCurves | 15082 | 12 | — | 0190-sliders.js |
| curvesBox | 15095 | 8 | — | 0190-sliders.js |
| drawCurves | 15103 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15123 | 10 | — | 0190-sliders.js |
| openPlot | 15133 | 213 | — | 0190-sliders.js |
| openPlotWith | 15354 | 30 | — | 0190-sliders.js |
| askEngine | 15389 | 4 | — | 0190-sliders.js |
| askNumber | 15398 | 4 | — | 0190-sliders.js |
| askText | 15404 | 1 | — | 0190-sliders.js |
| withoutC | 15408 | 8 | — | 0190-sliders.js |
| applyPending | 15417 | 45 | — | 0190-sliders.js |
| compute | 15462 | 98 | — | 0190-sliders.js |
| autoView | 15560 | 50 | — | 0190-sliders.js |
| ctlRoom | 15611 | 4 | — | 0190-sliders.js |
| withoutRoom | 15616 | 5 | — | 0190-sliders.js |
| gifRoom | 15622 | 5 | — | 0190-sliders.js |
| niceStep | 15627 | 6 | — | 0190-sliders.js |
| fmt | 15634 | 7 | — | 0190-sliders.js |
| gridValues | 15643 | 8 | — | 0190-sliders.js |
| viewOk | 15652 | 4 | — | 0190-sliders.js |
| draw | 15656 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15767 | 27 | — | 0190-sliders.js |
| shortValue | 15796 | 10 | — | 0190-sliders.js |
| zoom | 15806 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15837 | 134 | — | 0190-sliders.js |
| showPoint | 15971 | 22 | — | 0190-sliders.js |
| setItems | 15994 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16026 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16074 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16075 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16080 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16099 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16103 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16104 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16119 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16148 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16162 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16187 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16249 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16261 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16273 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16287 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16293 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16302 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16328 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16346 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16370 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16382 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16391 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16394 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16404 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16424 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16447 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16455 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16457 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16471 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16497 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16499 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16505 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16529 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16549 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16572 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16578 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16585 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16607 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16638 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16644 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16654 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16686 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16706 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16708 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16718 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16736 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16744 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16751 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16768 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16780 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16793 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16795 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16800 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16806 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16807 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16809 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16810 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16817 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16827 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16835 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16887 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16908 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16913 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16921 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16936 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16968 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17037 | 65 | — | 0230-area.js |
| syncAreaBox | 17103 | 8 | — | 0230-area.js |
| setAreaOpen | 17113 | 11 | — | 0230-area.js |
| revToggled | 17126 | 11 | — | 0230-area.js |
| revFailed | 17145 | 6 | — | 0230-area.js |
| revLit | 17151 | 1 | — | 0230-area.js |
| revTo3d | 17152 | 25 | — | 0230-area.js |
| revHint | 17179 | 13 | — | 0230-area.js |
| revReady | 17194 | 7 | — | 0230-area.js |
| buildShapes | 17205 | 27 | — | 0230-area.js |
| buildShapes2d | 17232 | 1 | — | 0230-area.js |
| drawShape2d | 17235 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17247 | 23 | — | 0230-area.js |
| areaG | 17270 | 1 | — | 0230-area.js |
| areaTyped | 17274 | 1 | — | 0230-area.js |
| areaPairChanged | 17275 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17347 | 16 | — | 0230-area.js |
| findCrossings | 17367 | 44 | — | 0230-area.js |
| crossingsOver | 17414 | 12 | — | 0230-area.js |
| short | 17427 | 1 | — | 0230-area.js |
| splitRoots | 17429 | 8 | — | 0230-area.js |
| computeArea | 17440 | 12 | — | 0230-area.js |
| areaNotDrawn | 17453 | 10 | — | 0230-area.js |
| areaKey | 17464 | 4 | — | 0230-area.js |
| showAreaMode | 17468 | 7 | — | 0230-area.js |
| setAreaMode | 17475 | 11 | — | 0230-area.js |
| revealArea | 17487 | 9 | — | 0230-area.js |
| computeAreaOnly | 17497 | 95 | — | 0230-area.js |
| seriesY | 17594 | 11 | — | 0230-area.js |
| drawArea | 17605 | 88 | — | 0230-area.js |
| fmtK | 17694 | 5 | — | 0230-area.js |
| revState | 17700 | 4 | — | 0230-area.js |
| revUndoable | 17704 | 12 | — | 0230-area.js |
| revRestore | 17716 | 7 | — | 0230-area.js |
| revOpen | 17724 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17743 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17744 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17746 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17751 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17763 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17766 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17779 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17794 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17843 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17850 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17857 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17868 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17891 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17912 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17926 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17936 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17940 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17995 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17997 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18143 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18170 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18261 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18407 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18439 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18452 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18468 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18469 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18471 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18483 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18496 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18503 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18507 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18518 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18724 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18741 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18907 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18925 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18928 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18952 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18972 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18979 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19004 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19017 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19083 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19196 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19231 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19244 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19274 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19296 | 1 | — | 0260-volume.js |
| shapeTo3d | 19298 | 7 | — | 0260-volume.js |
| buildVolume3d | 19305 | 146 | — | 0260-volume.js |
| volumeAuto | 19453 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19465 | 7 | — | 0260-volume.js |
| drawSphere | 19474 | 26 | — | 0260-volume.js |
| clearVolume | 19501 | 8 | — | 0260-volume.js |
| setVolumeShade | 19511 | 15 | — | 0260-volume.js |
| solidNow | 19534 | 7 | — | 0260-volume.js |
| showSolidValues | 19541 | 17 | — | 0260-volume.js |
| solidRefresh | 19559 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19564 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19571 | 30 | — | 0260-volume.js |
| volumeSetup | 19602 | 10 | — | 0260-volume.js |
| realRegion | 19622 | 10 | — | 0260-volume.js |
| findRealRegion | 19632 | 58 | — | 0260-volume.js |
| signChanges | 19691 | 9 | — | 0260-volume.js |
| polar | 19700 | 1 | — | 0260-volume.js |
| regionExpr | 19703 | 6 | — | 0260-volume.js |
| regionNumeric | 19711 | 10 | — | 0260-volume.js |
| regionDigits | 19722 | 1 | — | 0260-volume.js |
| regionExact | 19728 | 1 | — | 0260-volume.js |
| regionIntegral | 19731 | 8 | — | 0260-volume.js |
| aboutValue | 19740 | 1 | — | 0260-volume.js |
| computeVolume | 19743 | 32 | — | 0260-volume.js |
| encOffer | 19778 | 9 | — | 0260-volume.js |
| computeSurface | 19789 | 71 | — | 0260-volume.js |
| encD | 19883 | 1 | — | 0260-volume.js |
| encGrid | 19885 | 5 | — | 0260-volume.js |
| encParts | 19891 | 22 | — | 0260-volume.js |
| encEdge | 19915 | 14 | — | 0260-volume.js |
| nearSimples | 19930 | 12 | — | 0260-volume.js |
| nearSimple | 19942 | 1 | — | 0260-volume.js |
| shiftSq | 19944 | 1 | — | 0260-volume.js |
| encValues | 19946 | 1 | — | 0260-volume.js |
| encRound | 19948 | 39 | — | 0260-volume.js |
| encRect | 19989 | 33 | — | 0260-volume.js |
| encSum | 20024 | 28 | — | 0260-volume.js |
| encNumeric | 20054 | 6 | — | 0260-volume.js |
| encText | 20061 | 12 | — | 0260-volume.js |
| encExpr | 20075 | 13 | — | 0260-volume.js |
| encIntegral | 20090 | 20 | — | 0260-volume.js |
| encRegion | 20113 | 34 | — | 0260-volume.js |
| computeEnclosed | 20148 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20238 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20239 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20252 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20264 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20285 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20287 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20387 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20460 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20477 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20477 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20479 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20487 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20502 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20510 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20516 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20551 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20561 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20573 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20657 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20663 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20672 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20751 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20753 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20762 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20787 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20818 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20884 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20904 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20917 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20928 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20929 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20935 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20993 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20994 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20995 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20997 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20998 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21035 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21050 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21056 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21080 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21089 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21124 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21131 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21134 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21141 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21159 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21166 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21194 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21200 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21201 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21391 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21404 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21454 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21462 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21478 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21512 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21530 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21531 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21538 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21544 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21556 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21561 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21576 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21595 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21616 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21666 | 10 | — | 0290-3d-plot-1.js |
| labText | 21677 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21680 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21681 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21692 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21707 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21712 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21731 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21746 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21775 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21777 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21779 | 1 | — | 0290-3d-plot-1.js |
| digits | 21781 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21791 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21795 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21802 | 29 | — | 0290-3d-plot-1.js |
| digText | 21832 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21841 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21843 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21845 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21849 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21861 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21941 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21950 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21966 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21973 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22146 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22173 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22202 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22223 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22235 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22248 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22261 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22319 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22322 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22351 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22429 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22460 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22501 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22546 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22553 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22559 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22568 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22573 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22579 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22580 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22581 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22585 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22586 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22587 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22595 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22647 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22671 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22728 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22758 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22791 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22815 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22822 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22881 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22888 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23099 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23118 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23161 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23164 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23165 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23167 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23171 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23177 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23292 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23341 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23361 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23496 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23509 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23566 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23687 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23852 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23895 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24096 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24117 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24119 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24130 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24149 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24180 | 1 | — | 0310-3d-plot-3.js |
| pp | 24182 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24185 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24192 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24202 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24209 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24247 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24287 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24295 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24302 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24332 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24334 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24341 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24358 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24372 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24447 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24562 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24632 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24661 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24714 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24739 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24798 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24810 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25062 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25066 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25853 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25866 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25887 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25918 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26138 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26139 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26141 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26153 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26156 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26157 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26163 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26174 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26175 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26188 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26221 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26235 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26255 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26278 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26302 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26322 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26339 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26344 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26350 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26364 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26365 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26382 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26408 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26422 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26446 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26459 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26486 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27030 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27036 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27040 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27041 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27042 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27048 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27067 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27125 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27129 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27135 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27143 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27156 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27361 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27418 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27421 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27424 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27425 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27426 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27452 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27459 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27471 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27480 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27500 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27523 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27529 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27533 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27552 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27590 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27634 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27668 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27670 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27671 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27677 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27679 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27691 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27704 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27716 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27727 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27746 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27759 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27781 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27788 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27800 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27805 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27850 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27878 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27893 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27941 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28189 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28214 | 14 | — | 0380-user-definitions.js |
| noteNames | 28229 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28248 | 8 | — | 0380-user-definitions.js |
| noArgument | 28257 | 1 | — | 0380-user-definitions.js |
| savedForm | 28259 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28264 | 30 | — | 0380-user-definitions.js |
| renameDef | 28298 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28309 | 5 | — | 0380-user-definitions.js |
| defsNow | 28347 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28353 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28369 | 1 | — | 0380-user-definitions.js |
| openDefs | 28370 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28525 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28533 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28552 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28580 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28590 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28591 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28600 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28611 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28621 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28665 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28686 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28698 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28711 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28724 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28725 | 28 | — | 0400-history-search-selection.js |
| selKey | 28758 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28759 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28783 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28808 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28816 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28845 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28852 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28866 | 15 | — | 0400-history-search-selection.js |
| selMore | 28881 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28954 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28959 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28971 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28972 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28988 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28997 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29027 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29041 | 7 | — | 0410-memory-keys.js |
| showMemory | 29048 | 12 | — | 0410-memory-keys.js |
| memOp | 29066 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29086 | 1 | — | 0410-memory-keys.js |
| memRecall | 29095 | 3 | — | 0410-memory-keys.js |
| memAdd | 29100 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29170 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29185 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29202 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29207 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29224 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29234 | 5 | — | 0420-what-is-new.js |
| CARDS | 29241 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29249 | 5 | — | 0420-what-is-new.js |
| closeNews | 29256 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29257 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29301 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29324 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29325 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29328 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29339 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29341 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29369 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29375 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29383 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29388 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29397 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29447 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29449 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29465 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29475 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29485 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29493 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29495 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29516 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29538 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29556 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29565 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29582 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29585 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29591 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29600 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29610 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29621 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29646 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29650 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29657 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29678 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29679 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29693 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29699 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29705 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29720 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29824 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29831 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29859 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29865 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29874 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29881 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29888 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29894 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29899 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29904 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29905 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29906 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29915 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29920 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29931 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29938 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29962 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29965 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29982 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30013 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30023 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30028 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30031 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30034 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30038 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30049 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30068 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30290 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30307 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30309 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30317 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30321 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30328 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30337 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30344 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30351 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30374 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30375 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30379 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30391 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30405 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30467 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30500 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30587 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30604 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30609 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30615 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30653 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30655 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30657 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30660 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30667 | 1 | — | 0440-everyday-calculations.js |
| grown | 30670 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30672 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30752 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30754 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30794 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30801 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30803 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30804 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30806 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30808 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30810 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30813 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30817 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30817 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30819 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30820 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30821 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30823 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30825 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30838 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30842 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30843 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30847 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30906 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30916 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30926 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31024 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31098 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31147 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31224 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31268 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31278 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31338 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31345 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31347 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31367 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31368 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31369 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31371 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31374 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31375 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31421 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31436 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31440 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31446 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31452 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31499 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31515 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31517 | 5 | — | 0460-statistics-1.js |
| statNum | 31523 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31538 | 5 | — | 0460-statistics-1.js |
| statVal | 31547 | 4 | — | 0460-statistics-1.js |
| statPlain | 31559 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31570 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31582 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31594 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31607 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31614 | 4 | — | 0460-statistics-1.js |
| statMedian | 31624 | 1 | — | 0460-statistics-1.js |
| statSum | 31628 | 5 | — | 0460-statistics-1.js |
| statOne | 31634 | 17 | — | 0460-statistics-1.js |
| allSame | 31654 | 1 | — | 0460-statistics-1.js |
| statLine | 31657 | 17 | — | 0460-statistics-1.js |
| statR2 | 31676 | 10 | — | 0460-statistics-1.js |
| statModels | 31687 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31804 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31818 | 1 | — | 0460-statistics-1.js |
| notePut | 31819 | 1 | — | 0460-statistics-1.js |
| noteSum | 31820 | 1 | — | 0460-statistics-1.js |
| cellPut | 31823 | 1 | — | 0460-statistics-1.js |
| cellSum | 31824 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31825 | 21 | — | 0460-statistics-1.js |
| slipKey | 31874 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31876 | 155 | — | 0460-statistics-1.js |
| importDecode | 32048 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32066 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32087 | 7 | — | 0460-statistics-1.js |
| importParse | 32095 | 33 | — | 0460-statistics-1.js |
| importFailText | 32128 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32142 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32157 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32233 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32257 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32263 | 2 | — | 0460-statistics-1.js |
| noteWord | 32267 | 1 | — | 0460-statistics-1.js |
| noteUses | 32269 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32283 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32973 | 9 | — | 0470-statistics-2.js |
| DISTS | 32983 | 7 | — | 0470-statistics-2.js |
| distCheck | 32992 | 7 | — | 0470-statistics-2.js |
| distPdf | 33000 | 14 | — | 0470-statistics-2.js |
| distMoments | 33035 | 7 | — | 0470-statistics-2.js |
| distRange | 33042 | 8 | — | 0470-statistics-2.js |
| distExpr | 33056 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33071 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33091 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33134 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33162 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33178 | 8 | — | 0470-statistics-2.js |
| tickNum | 33186 | 1 | — | 0470-statistics-2.js |
| binStep | 33190 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33201 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33203 | 1 | — | 0470-statistics-2.js |
| statsNow | 33209 | 1 | — | 0470-statistics-2.js |
| statsWith | 33216 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33228 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33251 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33265 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34019 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34025 | 5 | — | 0470-statistics-2.js |
| unitKind | 34043 | 1 | — | 0470-statistics-2.js |
| convUnits | 34046 | 1 | — | 0470-statistics-2.js |
| unitShort | 34048 | 1 | — | 0470-statistics-2.js |
| unitName | 34050 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34052 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34053 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34055 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34057 | 4 | — | 0470-statistics-2.js |
| plainText | 34067 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34069 | 6 | — | 0470-statistics-2.js |
| currencySign | 34076 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34083 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34089 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34091 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34094 | 1 | — | 0470-statistics-2.js |
| unitParts | 34096 | 13 | — | 0470-statistics-2.js |
| unitWords | 34110 | 1 | — | 0470-statistics-2.js |
| unitFind | 34112 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34134 | 33 | — | 0470-statistics-2.js |
| openConverter | 34169 | 5 | — | 0470-statistics-2.js |
| convertPane | 34181 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34188 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34650 | 6 | — | 0480-tools-1.js |
| toolTexts | 34661 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34674 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34683 | 4 | — | 0480-tools-1.js |
| toolMoment | 34692 | 1 | — | 0480-tools-1.js |
| toolCopy | 34693 | 1 | — | 0480-tools-1.js |
| toolKeep | 34694 | 1 | — | 0480-tools-1.js |
| toolMemo | 34696 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34697 | 1 | — | 0480-tools-1.js |
| itApi | 34698 | 8 | — | 0480-tools-1.js |
| loadCAD | 34707 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34713 | 4 | — | 0480-tools-1.js |
| cadApi | 34717 | 12 | — | 0480-tools-1.js |
| openCAD | 34729 | 4 | — | 0480-tools-1.js |
| pickCad | 34735 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34760 | 8 | — | 0480-tools-1.js |
| cadArrived | 34768 | 26 | — | 0480-tools-1.js |
| loadAR | 34795 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34798 | 4 | — | 0480-tools-1.js |
| arApi | 34804 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34811 | 3 | — | 0480-tools-1.js |
| loadTech | 34817 | 4 | — | 0480-tools-1.js |
| jsonOf | 34821 | 1 | — | 0480-tools-1.js |
| techApi | 34822 | 23 | — | 0480-tools-1.js |
| openTech | 34845 | 3 | — | 0480-tools-1.js |
| openToolLine | 34849 | 1 | — | 0480-tools-1.js |
| itKindOf | 34854 | 17 | — | 0480-tools-1.js |
| itWork | 34871 | 4 | — | 0480-tools-1.js |
| itPreview | 34876 | 8 | — | 0480-tools-1.js |
| itCommit | 34885 | 13 | — | 0480-tools-1.js |
| updateItBand | 34901 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34917 | 3 | — | 0480-tools-1.js |
| useTool | 34920 | 12 | — | 0480-tools-1.js |
| toolRow | 34932 | 5 | — | 0480-tools-1.js |
| openTools | 34938 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35006 | 2 | — | 0480-tools-1.js |
| PV | 35009 | 23 | — | 0480-tools-1.js |
| PHYS | 35034 | 146 | — | 0480-tools-1.js |
| typedSig | 35182 | 8 | — | 0480-tools-1.js |
| sigRound | 35194 | 17 | — | 0480-tools-1.js |
| unitShow | 35212 | 1 | — | 0480-tools-1.js |
| supNum | 35213 | 1 | — | 0480-tools-1.js |
| unitDim | 35216 | 8 | — | 0480-tools-1.js |
| closedExpr | 35227 | 1 | — | 0480-tools-1.js |
| physValue | 35228 | 16 | — | 0480-tools-1.js |
| physParse | 35245 | 6 | — | 0480-tools-1.js |
| physAsk | 35264 | 1 | — | 0480-tools-1.js |
| physGate | 35266 | 21 | — | 0480-tools-1.js |
| physSolve | 35287 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35339 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35536 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35537 | 1 | — | 0480-tools-1.js |
| prRng | 35540 | 5 | — | 0480-tools-1.js |
| prGcd | 35545 | 1 | — | 0480-tools-1.js |
| prQ | 35546 | 1 | — | 0480-tools-1.js |
| prQtext | 35547 | 1 | — | 0480-tools-1.js |
| prPoly | 35550 | 9 | — | 0480-tools-1.js |
| prMake | 35560 | 75 | — | 0480-tools-1.js |
| prSteps | 35636 | 1 | — | 0480-tools-1.js |
| prAsk | 35637 | 6 | — | 0480-tools-1.js |
| prAnswer | 35644 | 8 | — | 0480-tools-1.js |
| prParts | 35653 | 7 | — | 0480-tools-1.js |
| prJudge | 35661 | 23 | — | 0480-tools-1.js |
| prHint | 35685 | 11 | — | 0480-tools-1.js |
| prRedo | 35696 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35697 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35698 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35702 | 2 | — | 0480-tools-1.js |
| prIsIT | 35704 | 1 | — | 0480-tools-1.js |
| prSub | 35705 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35706 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35707 | 76 | — | 0480-tools-1.js |
| prAskIT | 35783 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35809 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35821 | 18 | — | 0480-tools-1.js |
| prHintIT | 35840 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35868 | 32 | — | 0480-tools-1.js |
| itGoName | 36016 | 6 | — | 0490-tools-2.js |
| itGo | 36022 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36027 | 23 | — | 0490-tools-2.js |
| openITIndex | 36050 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36064 | 13 | — | 0490-tools-2.js |
| prPrint | 36077 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36087 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36197 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36281 | 1 | — | 0490-tools-2.js |
| cardOf | 36290 | 1 | — | 0490-tools-2.js |
| levelName | 36291 | 1 | — | 0490-tools-2.js |
| openLearn | 36292 | 31 | — | 0490-tools-2.js |
| cardGraph | 36324 | 37 | — | 0490-tools-2.js |
| cardExample | 36365 | 18 | — | 0490-tools-2.js |
| cardSection | 36383 | 1 | — | 0490-tools-2.js |
| symLearned | 36400 | 1 | — | 0490-tools-2.js |
| symDictInto | 36401 | 25 | — | 0490-tools-2.js |
| symExample | 36430 | 7 | — | 0490-tools-2.js |
| symSlider | 36438 | 28 | — | 0490-tools-2.js |
| openSymCard | 36467 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36494 | 33 | — | 0490-tools-2.js |
| openCard | 36528 | 35 | — | 0490-tools-2.js |
| autoArgs | 36564 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36565 | 27 | — | 0490-tools-2.js |
| keyWhere | 36596 | 8 | — | 0490-tools-2.js |
| howShown | 36604 | 1 | — | 0490-tools-2.js |
| howGo | 36605 | 1 | — | 0490-tools-2.js |
| howRow | 36606 | 9 | — | 0490-tools-2.js |
| cardForLine | 36616 | 24 | — | 0490-tools-2.js |
| cardKeys | 36641 | 1 | — | 0490-tools-2.js |
| cardHow | 36646 | 7 | — | 0490-tools-2.js |
| lsE | 36654 | 1 | — | 0490-tools-2.js |
| lsS | 36655 | 1 | — | 0490-tools-2.js |
| ownText | 36657 | 1 | — | 0490-tools-2.js |
| lessonFill | 36668 | 10 | — | 0490-tools-2.js |
| prHow | 36680 | 1 | — | 0490-tools-2.js |
| unitSheet | 36683 | 10 | — | 0490-tools-2.js |
| newestLine | 36696 | 1 | — | 0490-tools-2.js |
| openToolId | 36697 | 1 | — | 0490-tools-2.js |
| open3dTry | 36699 | 7 | — | 0490-tools-2.js |
| needLine | 36706 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36707 | 36 | — | 0490-tools-2.js |
| openAppCard | 36743 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36762 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36767 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36775 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36787 | 8 | — | 0500-lists.js |
| openLists | 36795 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36819 | 2 | — | 0510-result-actions.js |
| copyActs | 36821 | 1 | — | 0510-result-actions.js |
| valueSheet | 36822 | 6 | — | 0510-result-actions.js |
| resultSheet | 36836 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36849 | 7 | — | 0510-result-actions.js |
| keepResult | 36864 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36874 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37050 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37258 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37300 | 1 | — | 0520-settings.js |
| updateChips | 37301 | 12 | — | 0520-settings.js |
| fitBar | 37321 | 6 | — | 0520-settings.js |
| fitEntry | 37346 | 28 | — | 0520-settings.js |
| fieldInSight | 37376 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37386 | 10 | — | 0520-settings.js |
| precisionOther | 37397 | 6 | — | 0520-settings.js |
| cycle | 37403 | 7 | — | 0520-settings.js |
| quickNow | 37414 | 1 | — | 0520-settings.js |
| quickSheet | 37415 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37437 | 6 | — | 0520-settings.js |
| saveSettings | 37448 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37466 | 5 | — | 0530-about.js |
| shareApp | 37472 | 6 | — | 0530-about.js |
| sendFeedback | 37480 | 9 | — | 0530-about.js |
| openAbout | 37489 | 53 | — | 0530-about.js |
| loadLicenses | 37543 | 10 | — | 0530-about.js |
| openLicenses | 37553 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37582 | 1 | — | 0540-pro.js |
| proPrompt | 37588 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37625 | 5 | — | 0540-pro.js |
| openTerms | 37633 | 1 | — | 0540-pro.js |
| cautionLine | 37639 | 4 | — | 0540-pro.js |
| joinSentences | 37644 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37649 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37661 | 1 | — | 0540-pro.js |
| PRO_LINE | 37663 | 24 | — | 0540-pro.js |
| PRO_INFO | 37688 | 32 | — | 0540-pro.js |
| proFeatures | 37724 | 7 | — | 0540-pro.js |
| proIco | 37754 | 6 | — | 0540-pro.js |
| freeFeatures | 37761 | 6 | — | 0540-pro.js |
| openPro | 37767 | 7 | — | 0540-pro.js |
| proStrip | 37778 | 18 | — | 0540-pro.js |
| fillPro | 37796 | 78 | — | 0540-pro.js |
| buyPro | 37874 | 4 | — | 0540-pro.js |
| restorePro | 37878 | 5 | — | 0540-pro.js |
| proChanged | 37884 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37900 | 30 | — | 0550-export.js |
| plainNumber | 37935 | 4 | — | 0550-export.js |
| clearHistImport | 37947 | 4 | histImport | 0550-export.js |
| importHistory | 37951 | 6 | histImport | 0550-export.js |
| csvContext | 37972 | 6 | — | 0550-export.js |
| readContext | 37978 | 13 | — | 0550-export.js |
| mapSnapshot | 37991 | 1 | — | 0550-export.js |
| fitFormOk | 37996 | 1 | — | 0550-export.js |
| histArith | 37997 | 1 | — | 0550-export.js |
| histValueOk | 37998 | 1 | — | 0550-export.js |
| saysExact | 38001 | 1 | — | 0550-export.js |
| keptValueOk | 38002 | 1 | — | 0550-export.js |
| histDec | 38010 | 1 | — | 0550-export.js |
| histKindCell | 38018 | 1 | — | 0550-export.js |
| histValueCell | 38026 | 1 | — | 0550-export.js |
| histSolFits | 38029 | 9 | — | 0550-export.js |
| histValueFits | 38041 | 21 | — | 0550-export.js |
| histToolFromFile | 38066 | 15 | — | 0550-export.js |
| exprForm | 38085 | 1 | — | 0550-export.js |
| histKeyExpr | 38086 | 1 | — | 0550-export.js |
| histFromComma | 38088 | 7 | — | 0550-export.js |
| histFromFile | 38099 | 6 | — | 0550-export.js |
| histExprFromFile | 38108 | 4 | — | 0550-export.js |
| histMinute | 38114 | 1 | — | 0550-export.js |
| histFileSame | 38127 | 23 | — | 0550-export.js |
| histAnswerKey | 38153 | 6 | — | 0550-export.js |
| histSameLine | 38162 | 2 | — | 0550-export.js |
| renumberRead | 38168 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38183 | 6 | — | 0550-export.js |
| parseHistoryFile | 38190 | 98 | — | 0550-export.js |
| histCsvKey | 38313 | 1 | — | 0550-export.js |
| readHistoryFile | 38322 | 85 | histPinned | 0550-export.js |
| historyFileText | 38411 | 1 | — | 0550-export.js |
| exportHistory | 38414 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38438 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38443 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38451 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38461 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38467 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38476 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38494 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38524 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38547 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38559 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38570 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38608 | 7 | — | 0570-back-pause.js |
| resetKeys | 38619 | 5 | — | 0570-back-pause.js |
| resetSheet | 38624 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38649 | 12 | — | 0570-back-pause.js |
| undoReady | 38663 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38667 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38669 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38672 | 7 | — | 0570-back-pause.js |
| resetAll | 38679 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38709 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38718 | 23 | — | 0570-back-pause.js |
| defsOf | 38741 | 1 | — | 0570-back-pause.js |
| namesGone | 38743 | 10 | — | 0570-back-pause.js |
| putBackLater | 38756 | 7 | — | 0570-back-pause.js |
| lostSheet | 38765 | 10 | — | 0570-back-pause.js |
| resetUndo | 38775 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38836 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38845 | 4 | — | 0570-back-pause.js |
| plainObj | 38849 | 1 | — | 0570-back-pause.js |
| keptInner | 38851 | 1 | — | 0570-back-pause.js |
| nameOk | 38853 | 1 | — | 0570-back-pause.js |
| textOk | 38854 | 1 | — | 0570-back-pause.js |
| defVarOk | 38855 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38856 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38859 | 2 | — | 0570-back-pause.js |
| backupValue | 38862 | 57 | — | 0570-back-pause.js |
| backupCheck | 38922 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38971 | 4 | — | 0570-back-pause.js |
| utf8Size | 38996 | 10 | — | 0570-back-pause.js |
| megabytes | 39006 | 1 | — | 0570-back-pause.js |
| groupedInt | 39007 | 1 | — | 0570-back-pause.js |
| backupOver | 39009 | 35 | — | 0570-back-pause.js |
| backupData | 39045 | 24 | — | 0570-back-pause.js |
| backupExport | 39069 | 31 | — | 0570-back-pause.js |
| backupSaved | 39101 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39115 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39133 | 13 | — | 0570-back-pause.js |
| backupArrived | 39147 | 7 | — | 0570-back-pause.js |
| backupSheet | 39155 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39185 | 1 | — | 0570-back-pause.js |
| defineEach | 39187 | 13 | — | 0570-back-pause.js |
| backupApply | 39200 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39251 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39252 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39285 | 3 | — | 0580-boot.js |
| activeSkin | 39288 | 1 | — | 0580-boot.js |
| skinFace | 39290 | 6 | — | 0580-boot.js |
| openSettingAt | 39297 | 8 | — | 0580-boot.js |
| openThemes | 39306 | 5 | — | 0580-boot.js |
| closeSkinTip | 39316 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39317 | 21 | skinTip | 0580-boot.js |
| tellBars | 39341 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39351 | 7 | — | 0580-boot.js |
| addKeyHint | 39359 | 4 | — | 0580-boot.js |
| syncKeyHints | 39363 | 6 | — | 0580-boot.js |
| fitKeyHints | 39371 | 13 | — | 0580-boot.js |
| applyTheme | 39385 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39416 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39441 | 19 | — | 0580-boot.js |
| chooseLanguage | 39463 | 5 | — | 0580-boot.js |
| langAutoLabel | 39469 | 5 | — | 0580-boot.js |
| langAutoNote | 39474 | 1 | — | 0580-boot.js |
| setLanguage | 39475 | 27 | — | 0580-boot.js |
| laterScript | 39531 | 23 | — | 0580-boot.js |
| holdTaps | 39556 | 18 | — | 0580-boot.js |
| readKatex | 39575 | 19 | — | 0580-boot.js |
| wordsMoved | 39598 | 7 | — | 0580-boot.js |
| afterStart | 39605 | 1 | — | 0580-boot.js |
| boot | 39606 | 34 | — | 0580-boot.js |
| startEngine | 39642 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39644 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39691 | 7 | — | 0580-boot.js |
