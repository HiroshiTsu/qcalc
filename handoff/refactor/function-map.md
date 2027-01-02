# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,226、ページの関数の一番上の関数 1,843、共有の変数（let）118。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25162 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33675 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32670 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26597 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5991 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34600 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30292 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24906 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28052 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15186 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37532 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18612 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27267 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23991 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9989 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21295 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35760 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22984 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22067 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18835 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12534 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23783 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32263 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28499 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19399 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35451 | 146 | tools | 0480-tools-1.js |
| revShells | 18091 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18355 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5289 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15906 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12704 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2920 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1960 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1781 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11730 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1967 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2478 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28680 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9114 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28823 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32542 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1964 | 63 | 2 | keepLine, releaseKept |
| histSel | 1941 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1969 | 8 | 2 | liveCell, liveCellOff |
| page | 2245 | 8 | 2 | setPage, settingsChanged |
| sugData | 13895 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1943 | 5 | 2 | memAdd, memOp |
| backupTip | 39749 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1941 | 4 | 2 | closeNews, showNews |
| fromBand | 1970 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5913 | 4 | 2 | commit, commitWork |
| stopping | 5913 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39814 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1969 | 2 | 2 | liveCell, liveCellOff |
| refitT | 969 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1055 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3730 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5913 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13216 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13895 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38432 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39054 | 1 | 2 | fileSaved, saveText |
| S | 1018 | 80 | 1 | openSettings |
| NF | 1087 | 46 | 1 | applyNumFmt |
| commaMode | 1087 | 32 | 1 | applyNumFmt |
| engineReady | 3730 | 13 | 1 | tryEngine |
| ansNos | 1799 | 10 | 1 | setAnsNos |
| PRO | 1339 | 6 | 1 | proChanged |
| dualKeys | 2478 | 6 | 1 | applyDualKeys |
| rpnKeys | 2433 | 5 | 1 | buildKeypad |
| digitsSeen | 29701 | 4 | 1 | digitsMark |
| histQuery | 1941 | 3 | 1 | closeHistSearch |
| histReveal | 1973 | 3 | 1 | revealHistLine |
| histTouching | 1983 | 3 | 1 | histTouchEnd |
| pinch | 2094 | 3 | 1 | bindPinch |
| engineName | 37944 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2592 | 2 | 1 | progBand |
| rpnEl | 2792 | 2 | 1 | rpnPaint |
| previewTimer | 3730 | 2 | 1 | exprChanged |
| busyTimer | 5913 | 2 | 1 | commitWork |
| flashTimer | 6284 | 2 | 1 | flashRecorded |
| iRad | 16321 | 2 | 1 | computeCurveSolid |
| engineError | 37944 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 969 | 1 | 1 | applyTextSize |
| tapRef | 1967 | 1 | 1 | insertResult |
| liveRes | 1968 | 1 | 1 | showPreview |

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
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 947 | 1 | — | 0040-settings.js |
| clampText | 948 | 1 | — | 0040-settings.js |
| textFactor | 949 | 1 | — | 0040-settings.js |
| textScale | 950 | 1 | — | 0040-settings.js |
| histScale | 951 | 1 | — | 0040-settings.js |
| wrapMode | 959 | 1 | — | 0040-settings.js |
| wrapChars | 960 | 1 | — | 0040-settings.js |
| applyWrap | 961 | 5 | — | 0040-settings.js |
| applyTextSize | 970 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 986 | 5 | refitT | 0040-settings.js |
| setTextFactor | 993 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1069 | 4 | — | 0050-number-format.js |
| localeFormat | 1076 | 11 | — | 0050-number-format.js |
| groupLike | 1094 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1109 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1151 | 14 | — | 0050-number-format.js |
| isDigit | 1165 | 1 | — | 0050-number-format.js |
| dotInComma | 1167 | 1 | — | 0050-number-format.js |
| ungroupDots | 1173 | 5 | — | 0050-number-format.js |
| unApart | 1181 | 1 | — | 0050-number-format.js |
| toInternal | 1182 | 12 | — | 0050-number-format.js |
| basedPoint | 1195 | 1 | — | 0050-number-format.js |
| toDisplay | 1200 | 1 | — | 0050-number-format.js |
| answerDisplay | 1202 | 1 | — | 0050-number-format.js |
| withSigns | 1203 | 7 | — | 0050-number-format.js |
| displayed | 1210 | 8 | — | 0050-number-format.js |
| mathSource | 1235 | 13 | — | 0050-number-format.js |
| commaMath | 1249 | 17 | — | 0050-number-format.js |
| decSign | 1267 | 1 | — | 0050-number-format.js |
| digitSpaces | 1270 | 1 | — | 0050-number-format.js |
| barsProblem | 1274 | 5 | — | 0050-number-format.js |
| givenExpr | 1281 | 4 | — | 0050-number-format.js |
| formatProblem | 1286 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1340 | 8 | — | 0060-pro.js |
| proOffered | 1348 | 1 | — | 0060-pro.js |
| hasPro | 1349 | 1 | — | 0060-pro.js |
| proGate | 1420 | 6 | — | 0060-pro.js |
| maxPrecision | 1426 | 1 | — | 0060-pro.js |
| try3dLeft | 1436 | 4 | — | 0060-pro.js |
| can3d | 1440 | 1 | — | 0060-pro.js |
| may3d | 1442 | 1 | — | 0060-pro.js |
| open3dOk | 1444 | 6 | — | 0060-pro.js |
| startTry3d | 1450 | 6 | — | 0060-pro.js |
| endTry3d | 1457 | 7 | — | 0060-pro.js |
| showTry3d | 1464 | 1 | — | 0060-pro.js |
| trycadLeft | 1469 | 1 | — | 0060-pro.js |
| trycadMark | 1473 | 1 | — | 0060-pro.js |
| trycadWasOn | 1474 | 1 | — | 0060-pro.js |
| cadOk | 1475 | 12 | — | 0060-pro.js |
| endTrycad | 1487 | 6 | — | 0060-pro.js |
| left3d | 1495 | 6 | — | 0060-pro.js |
| reviewApi | 1525 | 4 | — | 0060-pro.js |
| reviewRec | 1529 | 1 | — | 0060-pro.js |
| installTime | 1537 | 6 | — | 0060-pro.js |
| reviewWhy | 1544 | 22 | — | 0060-pro.js |
| reviewMoment | 1567 | 6 | — | 0060-pro.js |
| askReview | 1573 | 6 | — | 0060-pro.js |
| reviewNote | 1579 | 1 | — | 0060-pro.js |
| noteUse | 1585 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1590 | 9 | — | 0060-pro.js |
| reviewDone | 1600 | 7 | — | 0060-pro.js |
| decimalsOnly | 1614 | 1 | — | 0060-pro.js |
| withFraction | 1616 | 1 | — | 0060-pro.js |
| optsFor | 1617 | 4 | — | 0060-pro.js |
| addNotes | 1624 | 4 | — | 0060-pro.js |
| exactBeside | 1631 | 4 | — | 0060-pro.js |
| plainerForms | 1635 | 19 | — | 0060-pro.js |
| engineOpts | 1654 | 7 | — | 0060-pro.js |
| timeLimit | 1686 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1704 | 14 | — | 0070-history.js |
| histLineCheck | 1746 | 16 | — | 0070-history.js |
| validAnsNo | 1762 | 1 | — | 0070-history.js |
| histNoOf | 1780 | 1 | — | 0070-history.js |
| numberLines | 1783 | 6 | histNo | 0070-history.js |
| ansSkip | 1798 | 1 | — | 0070-history.js |
| setAnsNos | 1807 | 4 | ansNos | 0070-history.js |
| ansOf | 1813 | 13 | — | 0070-history.js |
| ansFollowHistory | 1828 | 9 | — | 0070-history.js |
| ansOfNow | 1838 | 7 | — | 0070-history.js |
| keepAsAns | 1847 | 15 | — | 0070-history.js |
| ansAgain | 1862 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1885 | 6 | — | 0070-history.js |
| ansNowAt | 1892 | 6 | — | 0070-history.js |
| toAsk | 1913 | 1 | — | 0070-history.js |
| askUses | 1914 | 16 | — | 0070-history.js |
| saveHistoryNow | 1931 | 1 | — | 0070-history.js |
| trimHistory | 1934 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1993 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1999 | 1 | — | 0080-elements-1.js |
| histUser | 2000 | 1 | — | 0080-elements-1.js |
| pinHistHere | 2001 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2027 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2068 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2074 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2095 | 1 | — | 0080-elements-1.js |
| pinchApply | 2098 | 9 | — | 0080-elements-1.js |
| freezeLong | 2111 | 9 | — | 0080-elements-1.js |
| thawLong | 2120 | 1 | — | 0080-elements-1.js |
| bindPinch | 2121 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2231 | 1 | — | 0080-elements-1.js |
| makeKey | 2270 | 50 | — | 0080-elements-1.js |
| bindPress | 2323 | 25 | — | 0080-elements-1.js |
| openVarPop | 2351 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2364 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2370 | 1 | — | 0080-elements-1.js |
| symPage | 2374 | 23 | — | 0080-elements-1.js |
| symFindKey | 2399 | 1 | — | 0080-elements-1.js |
| openSymFind | 2400 | 14 | — | 0080-elements-1.js |
| symFields | 2416 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2434 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2480 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2503 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2504 | 12 | — | 0080-elements-1.js |
| setPage | 2516 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2529 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2542 | 9 | — | 0080-elements-1.js |
| progOn | 2562 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2563 | 4 | — | 0080-elements-1.js |
| progType | 2568 | 7 | — | 0080-elements-1.js |
| progInt | 2576 | 5 | — | 0080-elements-1.js |
| progParts | 2581 | 11 | — | 0080-elements-1.js |
| progBand | 2593 | 10 | progEl | 0080-elements-1.js |
| progSave | 2603 | 1 | — | 0080-elements-1.js |
| rpnClean | 2619 | 10 | — | 0080-elements-1.js |
| rpnItem | 2630 | 8 | — | 0080-elements-1.js |
| rpnLine | 2639 | 1 | — | 0080-elements-1.js |
| rpnFill | 2641 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2648 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2655 | 1 | — | 0080-elements-1.js |
| rpnSave | 2657 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2658 | 1 | — | 0080-elements-1.js |
| rpnKey | 2662 | 7 | — | 0080-elements-1.js |
| rpnArg | 2672 | 14 | — | 0080-elements-1.js |
| rpnWork | 2689 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2699 | 1 | — | 0080-elements-1.js |
| rpnTake | 2700 | 16 | — | 0080-elements-1.js |
| rpnOp | 2716 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2741 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2752 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2763 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2769 | 7 | — | 0080-elements-1.js |
| rpnShown | 2780 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2793 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2822 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2825 | 6 | — | 0080-elements-1.js |
| progRefresh | 2832 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2837 | 37 | — | 0080-elements-1.js |
| stepArrow | 2877 | 1 | — | 0080-elements-1.js |
| setExpr | 2912 | 5 | — | 0080-elements-1.js |
| nfOpts | 2921 | 1 | — | 0080-elements-1.js |
| tgt | 2925 | 1 | — | 0080-elements-1.js |
| boxed | 2925 | 1 | — | 0080-elements-1.js |
| targetChanged | 2928 | 1 | — | 0080-elements-1.js |
| boxSelected | 2930 | 1 | — | 0080-elements-1.js |
| stepOver | 2932 | 1 | — | 0080-elements-1.js |
| insert | 2933 | 41 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3027 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3058 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3060 | 1 | — | 0080-elements-1.js |
| mlFromField | 3064 | 23 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 15 | — | 0080-elements-1.js |
| mlAction | 3129 | 8 | — | 0080-elements-1.js |
| action | 3137 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3228 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3342 | 14 | — | 0080-elements-1.js |
| autosize | 3356 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3378 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3385 | 15 | — | 0080-elements-1.js |
| revealX | 3400 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3423 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3462 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3463 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3499 | 1 | — | 0086-key-modes.js |
| kmParen | 3501 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3507 | 5 | — | 0086-key-modes.js |
| kmBuild | 3512 | 12 | — | 0086-key-modes.js |
| firstModes | 3533 | 5 | — | 0086-key-modes.js |
| kmTitle | 3546 | 1 | — | 0086-key-modes.js |
| kmChoose | 3547 | 5 | — | 0086-key-modes.js |
| kmSet | 3552 | 5 | — | 0086-key-modes.js |
| kmSync | 3558 | 24 | — | 0086-key-modes.js |
| kmLeave | 3583 | 1 | — | 0086-key-modes.js |
| focusExpr | 3584 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3598 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3618 | 9 | — | 0090-elements-2.js |
| givenRead | 3634 | 61 | — | 0090-elements-2.js |
| stopped | 3696 | 1 | — | 0090-elements-2.js |
| partOnly | 3698 | 14 | — | 0090-elements-2.js |
| leftOver | 3713 | 4 | — | 0090-elements-2.js |
| normalizeField | 3720 | 7 | — | 0090-elements-2.js |
| draftNow | 3732 | 1 | — | 0090-elements-2.js |
| syncTyping | 3773 | 1 | — | 0090-elements-2.js |
| widthsNow | 3778 | 1 | — | 0090-elements-2.js |
| exprChanged | 3781 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3805 | 1 | — | 0090-elements-2.js |
| asRead | 3806 | 1 | — | 0090-elements-2.js |
| treeProblem | 3829 | 30 | — | 0090-elements-2.js |
| isOpen | 3860 | 1 | — | 0090-elements-2.js |
| updateMathView | 3864 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3897 | 9 | — | 0090-elements-2.js |
| mathMarks | 3909 | 9 | — | 0090-elements-2.js |
| naturalSource | 3924 | 8 | — | 0090-elements-2.js |
| revealAt | 3932 | 10 | — | 0090-elements-2.js |
| revealIn | 3943 | 5 | — | 0090-elements-2.js |
| inputNotes | 3994 | 72 | — | 0090-elements-2.js |
| withNotes | 4068 | 11 | — | 0090-elements-2.js |
| previewFor | 4081 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4106 | 9 | — | 0090-elements-2.js |
| previewRefs | 4118 | 9 | — | 0090-elements-2.js |
| stopPreview | 4129 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4130 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4169 | 17 | — | 0090-elements-2.js |
| resultOf | 4188 | 1 | — | 0090-elements-2.js |
| shownText | 4189 | 6 | — | 0090-elements-2.js |
| displayResult | 4195 | 7 | — | 0090-elements-2.js |
| typedAgain | 4206 | 5 | — | 0090-elements-2.js |
| copyResultText | 4211 | 5 | — | 0090-elements-2.js |
| latexOf | 4219 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4253 | 20 | — | 0090-elements-2.js |
| ungroupText | 4275 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4281 | 4 | — | 0090-elements-2.js |
| resultText | 4285 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4296 | 40 | — | 0090-elements-2.js |
| supText | 4349 | 1 | — | 0090-elements-2.js |
| topApprox | 4351 | 13 | — | 0090-elements-2.js |
| answerWords | 4367 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4375 | 1 | — | 0090-elements-2.js |
| solved | 4376 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4379 | 1 | — | 0090-elements-2.js |
| resultLines | 4389 | 7 | — | 0090-elements-2.js |
| hasUnits | 4397 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4405 | 7 | — | 0090-elements-2.js |
| numberNodes | 4415 | 41 | — | 0090-elements-2.js |
| plainInto | 4457 | 14 | — | 0090-elements-2.js |
| groupText | 4477 | 14 | — | 0090-elements-2.js |
| mathWords | 4495 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4559 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4590 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4627 | 13 | — | 0090-elements-2.js |
| showResult | 4641 | 9 | — | 0090-elements-2.js |
| nearFit | 4650 | 12 | — | 0090-elements-2.js |
| showOnly | 4662 | 20 | — | 0090-elements-2.js |
| showReply | 4682 | 1 | — | 0090-elements-2.js |
| fitLines | 4685 | 37 | — | 0090-elements-2.js |
| isMathWord | 4725 | 1 | — | 0090-elements-2.js |
| mathResult | 4728 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4943 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4944 | 6 | — | 0090-elements-2.js |
| argName | 5030 | 8 | — | 0090-elements-2.js |
| argNames | 5038 | 1 | — | 0090-elements-2.js |
| kindText | 5039 | 7 | — | 0090-elements-2.js |
| lineMessage | 5049 | 1 | — | 0090-elements-2.js |
| localMessage | 5050 | 1 | — | 0090-elements-2.js |
| engineMessage | 5051 | 16 | — | 0090-elements-2.js |
| sayable | 5075 | 1 | — | 0090-elements-2.js |
| POLE | 5076 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5077 | 1 | — | 0090-elements-2.js |
| typedCall | 5079 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5083 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5094 | 1 | — | 0100-giac-1.js |
| casKind | 5098 | 4 | — | 0100-giac-1.js |
| lateReply | 5102 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5104 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5117 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5118 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5128 | 7 | — | 0100-giac-1.js |
| casHint | 5136 | 13 | — | 0100-giac-1.js |
| casLoad | 5152 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5156 | 9 | — | 0100-giac-1.js |
| casFailText | 5167 | 1 | — | 0100-giac-1.js |
| casPlain | 5174 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5175 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5180 | 6 | — | 0100-giac-1.js |
| casChecks | 5189 | 1 | — | 0100-giac-1.js |
| casSame | 5190 | 1 | — | 0100-giac-1.js |
| casClose | 5190 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5191 | 1 | — | 0100-giac-1.js |
| casCheck | 5191 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5198 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5228 | 21 | — | 0100-giac-1.js |
| casAngled | 5254 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5260 | 16 | — | 0100-giac-1.js |
| casSigned | 5279 | 9 | — | 0100-giac-1.js |
| casTry | 5289 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5437 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5460 | 65 | — | 0100-giac-1.js |
| whyNone | 5526 | 6 | — | 0100-giac-1.js |
| topArgs | 5533 | 10 | — | 0100-giac-1.js |
| orderNote | 5545 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5548 | 1 | — | 0100-giac-1.js |
| engineForm | 5549 | 1 | — | 0100-giac-1.js |
| exactAgain | 5560 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5571 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5609 | 15 | — | 0100-giac-1.js |
| quantityName | 5624 | 1 | — | 0100-giac-1.js |
| dimText | 5626 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5638 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5648 | 11 | — | 0100-giac-1.js |
| targetOf | 5660 | 19 | — | 0100-giac-1.js |
| dimSum | 5680 | 1 | — | 0100-giac-1.js |
| powersOf | 5681 | 1 | — | 0100-giac-1.js |
| sourceOf | 5683 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5702 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5703 | 1 | — | 0100-giac-1.js |
| otherKind | 5704 | 1 | — | 0100-giac-1.js |
| nearKind | 5707 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5765 | 25 | — | 0100-giac-1.js |
| showPreview | 5798 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5808 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5809 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5810 | 39 | — | 0100-giac-1.js |
| inchHint | 5852 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5866 | 1 | — | 0100-giac-1.js |
| symbolNote | 5869 | 21 | — | 0100-giac-1.js |
| inNote | 5891 | 4 | — | 0100-giac-1.js |
| inchNote | 5895 | 10 | — | 0100-giac-1.js |
| cutMessage | 5906 | 6 | — | 0100-giac-1.js |
| STARTING | 5913 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5928 | 1 | — | 0100-giac-1.js |
| fieldStep | 5929 | 1 | — | 0100-giac-1.js |
| later | 5930 | 1 | — | 0100-giac-1.js |
| waits | 5931 | 1 | — | 0100-giac-1.js |
| commit | 5952 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5971 | 5 | — | 0100-giac-1.js |
| unanswered | 5978 | 7 | — | 0100-giac-1.js |
| exactCame | 5988 | 3 | — | 0100-giac-1.js |
| commitWork | 5991 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6276 | 1 | — | 0100-giac-1.js |
| keptStale | 6277 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6281 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6285 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6296 | 11 | — | 0100-giac-1.js |
| keepLine | 6307 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6348 | 20 | — | 0100-giac-1.js |
| releaseKept | 6370 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6403 | 1 | — | 0100-giac-1.js |
| keptCut | 6410 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6461 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6486 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6519 | 16 | — | 0100-giac-1.js |
| definitionKept | 6537 | 23 | — | 0100-giac-1.js |
| definitionMade | 6560 | 11 | — | 0100-giac-1.js |
| setInput | 6571 | 13 | — | 0100-giac-1.js |
| hasAns | 6590 | 1 | — | 0110-giac-2.js |
| ansResolved | 6591 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6612 | 7 | — | 0110-giac-2.js |
| announce | 6644 | 7 | — | 0110-giac-2.js |
| formBoxes | 6674 | 1 | — | 0110-giac-2.js |
| cfRow | 6676 | 1 | — | 0110-giac-2.js |
| cfCol | 6677 | 1 | — | 0110-giac-2.js |
| cfOp | 6678 | 1 | — | 0110-giac-2.js |
| cfBig | 6679 | 1 | — | 0110-giac-2.js |
| cfT | 6680 | 1 | — | 0110-giac-2.js |
| cfLbl | 6681 | 1 | — | 0110-giac-2.js |
| textWidth | 6781 | 1 | — | 0110-giac-2.js |
| cfTeX | 6783 | 1 | — | 0110-giac-2.js |
| renderTeX | 6784 | 4 | — | 0110-giac-2.js |
| scanBox | 6792 | 11 | — | 0110-giac-2.js |
| boxText | 6804 | 5 | — | 0110-giac-2.js |
| asUnknown | 6812 | 5 | — | 0110-giac-2.js |
| formUnknown | 6820 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6822 | 9 | — | 0110-giac-2.js |
| formVar | 6832 | 5 | — | 0110-giac-2.js |
| formValue | 6837 | 10 | — | 0110-giac-2.js |
| eqNames | 6848 | 4 | — | 0110-giac-2.js |
| countEq | 6852 | 1 | — | 0110-giac-2.js |
| formProblems | 6854 | 36 | — | 0110-giac-2.js |
| formMissing | 6891 | 9 | — | 0110-giac-2.js |
| openForm | 6901 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7024 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7086 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7110 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7160 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7164 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7199 | 7 | — | 0110-giac-2.js |
| showCellPos | 7206 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7211 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7240 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7250 | 1 | — | 0110-giac-2.js |
| buildEquations | 7251 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7285 | 2 | — | 0110-giac-2.js |
| removeEquation | 7287 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7298 | 6 | — | 0110-giac-2.js |
| eqSide | 7305 | 5 | — | 0110-giac-2.js |
| solveExpr | 7310 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7324 | 4 | — | 0110-giac-2.js |
| closeForm | 7328 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7340 | 4 | — | 0110-giac-2.js |
| focusBox | 7347 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7356 | 11 | — | 0110-giac-2.js |
| formEnter | 7370 | 17 | — | 0110-giac-2.js |
| formChanged | 7387 | 68 | — | 0110-giac-2.js |
| revealResult | 7459 | 14 | — | 0110-giac-2.js |
| formInsert | 7474 | 16 | — | 0110-giac-2.js |
| formCalculate | 7490 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7523 | 8 | — | 0110-giac-2.js |
| formRestore | 7531 | 8 | — | 0110-giac-2.js |
| formRemember | 7540 | 19 | — | 0110-giac-2.js |
| keepDraft | 7562 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7567 | 5 | — | 0110-giac-2.js |
| formStep | 7573 | 14 | — | 0110-giac-2.js |
| formClear | 7587 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7598 | 23 | — | 0110-giac-2.js |
| matrixCells | 7622 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7632 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7645 | 8 | — | 0110-giac-2.js |
| tableIn | 7662 | 18 | — | 0110-giac-2.js |
| splitRow | 7680 | 1 | — | 0110-giac-2.js |
| pasteValue | 7696 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7704 | 10 | — | 0110-giac-2.js |
| pastedValues | 7715 | 7 | — | 0110-giac-2.js |
| pastedCells | 7723 | 8 | — | 0110-giac-2.js |
| pasteText | 7733 | 6 | — | 0110-giac-2.js |
| clipApi | 7742 | 1 | — | 0110-giac-2.js |
| clipShow | 7745 | 4 | — | 0110-giac-2.js |
| clipLook | 7749 | 8 | — | 0110-giac-2.js |
| clipPaste | 7757 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7770 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7839 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7848 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7877 | 27 | — | 0110-giac-2.js |
| parseBlock | 7905 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7919 | 21 | — | 0110-giac-2.js |
| formPaste | 7940 | 28 | — | 0110-giac-2.js |
| splitTop | 7970 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7981 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8024 | 9 | — | 0110-giac-2.js |
| hasX | 8039 | 1 | — | 0110-giac-2.js |
| r6 | 8040 | 1 | — | 0110-giac-2.js |
| eqVars | 8041 | 4 | — | 0110-giac-2.js |
| formGraphable | 8045 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8065 | 12 | — | 0110-giac-2.js |
| around | 8077 | 1 | — | 0110-giac-2.js |
| pairText | 8079 | 1 | — | 0110-giac-2.js |
| formGraph | 8080 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8164 | 11 | — | 0120-giac-3.js |
| plotSystem | 8176 | 15 | — | 0120-giac-3.js |
| matrixRows | 8202 | 15 | — | 0120-giac-3.js |
| graphRoute | 8217 | 39 | — | 0120-giac-3.js |
| graphOf | 8256 | 23 | — | 0120-giac-3.js |
| graphLabel | 8280 | 2 | — | 0120-giac-3.js |
| plottable | 8287 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8299 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8316 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8323 | 1 | — | 0120-giac-3.js |
| beforeClose | 8325 | 4 | — | 0120-giac-3.js |
| selectBox | 8331 | 17 | — | 0120-giac-3.js |
| firstPart | 8350 | 1 | — | 0120-giac-3.js |
| referenceParts | 8364 | 1 | — | 0120-giac-3.js |
| referenceText | 8365 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8366 | 1 | — | 0120-giac-3.js |
| lineRefs | 8368 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8369 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8396 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8418 | 1 | — | 0120-giac-3.js |
| asValue | 8421 | 1 | — | 0120-giac-3.js |
| refsPut | 8423 | 23 | — | 0120-giac-3.js |
| putAns | 8452 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8463 | 1 | — | 0120-giac-3.js |
| isOwnName | 8474 | 1 | — | 0120-giac-3.js |
| ansApart | 8475 | 1 | — | 0120-giac-3.js |
| ansFixed | 8476 | 12 | — | 0120-giac-3.js |
| ansNot | 8488 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8503 | 1 | — | 0120-giac-3.js |
| hasConstant | 8536 | 4 | — | 0120-giac-3.js |
| madeFunction | 8541 | 1 | — | 0120-giac-3.js |
| rowValue | 8543 | 10 | — | 0120-giac-3.js |
| wrapValue | 8558 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8561 | 7 | — | 0120-giac-3.js |
| roundHowText | 8569 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8575 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8581 | 1 | — | 0120-giac-3.js |
| sureZeros | 8586 | 6 | — | 0120-giac-3.js |
| endsOf | 8593 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8597 | 1 | — | 0120-giac-3.js |
| farFrom | 8599 | 8 | — | 0120-giac-3.js |
| halfUlp | 8608 | 1 | — | 0120-giac-3.js |
| keptValue | 8616 | 11 | — | 0120-giac-3.js |
| applyUnc | 8629 | 1 | — | 0120-giac-3.js |
| settlePM | 8634 | 1 | — | 0120-giac-3.js |
| settleUnc | 8639 | 24 | — | 0120-giac-3.js |
| pmRight | 8680 | 1 | — | 0120-giac-3.js |
| lossKind | 8681 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8696 | 1 | — | 0120-giac-3.js |
| lossFound | 8700 | 18 | — | 0120-giac-3.js |
| settleLoss | 8720 | 35 | — | 0120-giac-3.js |
| lossPreview | 8757 | 6 | — | 0120-giac-3.js |
| decParts | 8765 | 1 | — | 0120-giac-3.js |
| sigDigits | 8767 | 1 | — | 0120-giac-3.js |
| roundSig | 8769 | 1 | — | 0120-giac-3.js |
| decAgree | 8771 | 1 | — | 0120-giac-3.js |
| curPrecision | 8773 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8777 | 1 | — | 0120-giac-3.js |
| ansBack | 8793 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8810 | 1 | — | 0120-giac-3.js |
| bigGet | 8816 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8819 | 1 | — | 0120-giac-3.js |
| bigTried | 8820 | 1 | — | 0120-giac-3.js |
| hpGet | 8821 | 1 | — | 0120-giac-3.js |
| selUnc | 8825 | 5 | — | 0120-giac-3.js |
| lineUsable | 8831 | 1 | — | 0120-giac-3.js |
| refApprox | 8833 | 7 | — | 0120-giac-3.js |
| refineRefs | 8844 | 36 | — | 0120-giac-3.js |
| askExact | 8890 | 8 | — | 0120-giac-3.js |
| askValue | 8898 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8914 | 23 | — | 0120-giac-3.js |
| knowSure | 8939 | 26 | — | 0120-giac-3.js |
| sureRefs | 8966 | 6 | — | 0120-giac-3.js |
| lineAgain | 8977 | 1 | — | 0120-giac-3.js |
| ungrouped | 8978 | 1 | — | 0120-giac-3.js |
| bigExact | 8979 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9020 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9032 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9038 | 4 | — | 0120-giac-3.js |
| insertResult | 9043 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9081 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9090 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9092 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9098 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9099 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9107 | 1 | — | 0120-giac-3.js |
| renderHistory | 9115 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9154 | 6 | — | 0120-giac-3.js |
| drawOlder | 9160 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9177 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9181 | 12 | — | 0120-giac-3.js |
| seenExpr | 9194 | 1 | — | 0120-giac-3.js |
| historyItem | 9196 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9261 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9287 | 16 | — | 0120-giac-3.js |
| oneItems | 9310 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9311 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9312 | 11 | — | 0120-giac-3.js |
| oneLines | 9323 | 19 | — | 0120-giac-3.js |
| edgeFade | 9344 | 6 | — | 0120-giac-3.js |
| fadeSel | 9354 | 1 | — | 0120-giac-3.js |
| fadesIn | 9355 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9368 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9381 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9415 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9437 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9438 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9446 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9481 | 1 | — | 0120-giac-3.js |
| historyMenu | 9482 | 93 | — | 0120-giac-3.js |
| functionOfX | 9577 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9586 | 5 | — | 0130-next-steps-and-details-1.js |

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
| vtValue | 9803 | 19 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9822 | 110 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9941 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9989 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10178 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10241 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10276 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10297 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11411 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11425 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11428 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11434 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11435 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11452 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11456 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11457 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11469 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11479 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11541 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11581 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11714 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11751 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11758 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11759 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11771 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11772 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11773 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11774 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11780 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11809 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11816 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11828 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11837 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11853 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11907 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11948 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11957 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11966 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11975 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11985 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12001 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12009 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12015 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12031 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12035 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12047 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12048 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12050 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12053 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12059 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12075 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12076 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12078 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12085 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12106 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12117 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12128 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12151 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12161 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12171 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12178 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12186 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12187 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12236 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12240 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12252 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12306 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12318 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12336 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12337 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12338 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12338 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12338 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12342 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12353 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12354 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12360 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12377 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12384 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12395 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12403 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12431 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12433 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12447 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12462 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12495 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12509 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12516 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12517 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12529 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12534 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12696 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12707 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12725 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12734 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12755 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12761 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12782 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12788 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12798 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12813 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12846 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12851 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12890 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12918 | 4 | — | 0150-a-line-of-the.js |
| layers | 12922 | 17 | — | 0150-a-line-of-the.js |
| panel | 12941 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12986 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13061 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13092 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13109 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13160 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13190 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13217 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13222 | 14 | — | 0160-examples.js |
| runStarter | 13236 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13246 | 1 | — | 0160-examples.js |
| useExample | 13388 | 4 | — | 0160-examples.js |
| openExamples | 13392 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13428 | 8 | — | 0170-catalogs.js |
| readCatalog | 13443 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13509 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13517 | 7 | — | 0170-catalogs.js |
| catName | 13565 | 1 | — | 0170-catalogs.js |
| openCatalog | 13735 | 67 | — | 0170-catalogs.js |
| localName | 13807 | 8 | — | 0170-catalogs.js |
| catalogRow | 13815 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13855 | 6 | — | 0170-catalogs.js |
| argSep | 13863 | 1 | — | 0170-catalogs.js |
| syntaxText | 13864 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13875 | 4 | — | 0170-catalogs.js |
| useItem | 13879 | 5 | — | 0170-catalogs.js |
| unitText | 13922 | 5 | — | 0170-catalogs.js |
| loadSugData | 13927 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13934 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13962 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13978 | 15 | — | 0170-catalogs.js |
| unitsIn | 13995 | 14 | — | 0170-catalogs.js |
| unitNote | 14009 | 1 | — | 0170-catalogs.js |
| conversionChips | 14071 | 13 | — | 0170-catalogs.js |
| nameChips | 14086 | 40 | — | 0170-catalogs.js |
| ownChips | 14127 | 7 | — | 0170-catalogs.js |
| unitCategory | 14135 | 4 | — | 0170-catalogs.js |
| showSuggest | 14139 | 11 | — | 0170-catalogs.js |
| applySuggest | 14151 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14177 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14219 | 62 | — | 0170-catalogs.js |
| argContext | 14287 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14305 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14342 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14376 | 1 | — | 0180-plot.js |
| topParts | 14378 | 12 | — | 0180-plot.js |
| topEquals | 14391 | 9 | — | 0180-plot.js |
| polarText | 14401 | 1 | — | 0180-plot.js |
| lineItems | 14403 | 28 | — | 0180-plot.js |
| equal2dKey | 14435 | 1 | — | 0180-plot.js |
| equal2dFor | 14436 | 9 | — | 0180-plot.js |
| plotItems | 14445 | 7 | — | 0180-plot.js |
| itemDefines | 14455 | 1 | — | 0180-plot.js |
| boxKind | 14470 | 1 | — | 0180-plot.js |
| tRange | 14472 | 1 | — | 0180-plot.js |
| sampleCurve | 14474 | 28 | — | 0180-plot.js |
| marchCells | 14504 | 48 | — | 0180-plot.js |
| gridAxis | 14552 | 1 | — | 0180-plot.js |
| computeImplicit | 14554 | 50 | — | 0180-plot.js |
| implicitWindow | 14605 | 8 | — | 0180-plot.js |
| shownExpr | 14616 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14628 | 1 | — | 0190-sliders.js |
| fkLetters | 14631 | 4 | — | 0190-sliders.js |
| sliderLetters | 14635 | 10 | — | 0190-sliders.js |
| withSliders | 14646 | 4 | — | 0190-sliders.js |
| sliderOf | 14653 | 9 | — | 0190-sliders.js |
| sliderSet | 14662 | 5 | — | 0190-sliders.js |
| sliderValues | 14667 | 5 | — | 0190-sliders.js |
| sliderShown | 14672 | 1 | — | 0190-sliders.js |
| sliderBox | 14675 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14803 | 22 | — | 0190-sliders.js |
| sliderGif | 14827 | 39 | — | 0190-sliders.js |
| frameWithBand | 14867 | 12 | — | 0190-sliders.js |
| closedCurve | 14881 | 6 | — | 0190-sliders.js |
| selfCrossings | 14893 | 35 | — | 0190-sliders.js |
| crossesItself | 14928 | 40 | — | 0190-sliders.js |
| polarCover | 14977 | 42 | — | 0190-sliders.js |
| overlapShare | 15019 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15059 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15090 | 1 | — | 0190-sliders.js |
| curveValue | 15091 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15112 | 23 | — | 0190-sliders.js |
| computeCurves | 15135 | 12 | — | 0190-sliders.js |
| curvesBox | 15148 | 8 | — | 0190-sliders.js |
| drawCurves | 15156 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15176 | 10 | — | 0190-sliders.js |
| openPlot | 15186 | 213 | — | 0190-sliders.js |
| openPlotWith | 15407 | 30 | — | 0190-sliders.js |
| askEngine | 15442 | 4 | — | 0190-sliders.js |
| askNumber | 15451 | 4 | — | 0190-sliders.js |
| askText | 15457 | 1 | — | 0190-sliders.js |
| withoutC | 15461 | 8 | — | 0190-sliders.js |
| applyPending | 15470 | 45 | — | 0190-sliders.js |
| compute | 15529 | 100 | — | 0190-sliders.js |
| autoView | 15629 | 50 | — | 0190-sliders.js |
| ctlRoom | 15680 | 4 | — | 0190-sliders.js |
| withoutRoom | 15685 | 5 | — | 0190-sliders.js |
| gifRoom | 15691 | 5 | — | 0190-sliders.js |
| niceStep | 15696 | 6 | — | 0190-sliders.js |
| fmt | 15703 | 7 | — | 0190-sliders.js |
| gridValues | 15712 | 8 | — | 0190-sliders.js |
| viewOk | 15721 | 4 | — | 0190-sliders.js |
| draw | 15725 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15836 | 27 | — | 0190-sliders.js |
| shortValue | 15865 | 10 | — | 0190-sliders.js |
| zoom | 15875 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15906 | 134 | — | 0190-sliders.js |
| showPoint | 16040 | 22 | — | 0190-sliders.js |
| setItems | 16063 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16095 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16143 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16144 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16149 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16168 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16172 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16173 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16188 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16217 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16231 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16256 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16319 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16331 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16343 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16357 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16363 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16372 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16398 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16416 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16440 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16452 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16464 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16474 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16494 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16517 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16527 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16541 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16567 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16569 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16575 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16599 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16619 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16642 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16648 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16656 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16678 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16709 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16715 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16725 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16757 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16777 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16779 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16789 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16807 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16815 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16824 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16854 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16866 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16879 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16881 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16886 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16892 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16893 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16895 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16896 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16903 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16913 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16921 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16973 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16994 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16999 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17007 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17022 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17054 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17123 | 65 | — | 0230-area.js |
| syncAreaBox | 17189 | 8 | — | 0230-area.js |
| setAreaOpen | 17199 | 11 | — | 0230-area.js |
| revToggled | 17212 | 11 | — | 0230-area.js |
| revFailed | 17231 | 6 | — | 0230-area.js |
| revLit | 17237 | 1 | — | 0230-area.js |
| revTo3d | 17238 | 25 | — | 0230-area.js |
| revHint | 17265 | 13 | — | 0230-area.js |
| revReady | 17280 | 7 | — | 0230-area.js |
| buildShapes | 17291 | 27 | — | 0230-area.js |
| buildShapes2d | 17318 | 1 | — | 0230-area.js |
| drawShape2d | 17321 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17333 | 23 | — | 0230-area.js |
| areaG | 17356 | 1 | — | 0230-area.js |
| areaTyped | 17360 | 1 | — | 0230-area.js |
| areaPairChanged | 17361 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17433 | 16 | — | 0230-area.js |
| findCrossings | 17453 | 52 | — | 0230-area.js |
| crossingsOver | 17508 | 12 | — | 0230-area.js |
| short | 17521 | 1 | — | 0230-area.js |
| splitRoots | 17523 | 8 | — | 0230-area.js |
| computeArea | 17534 | 12 | — | 0230-area.js |
| areaNotDrawn | 17547 | 10 | — | 0230-area.js |
| areaKey | 17558 | 4 | — | 0230-area.js |
| showAreaMode | 17562 | 7 | — | 0230-area.js |
| setAreaMode | 17569 | 11 | — | 0230-area.js |
| revealArea | 17581 | 9 | — | 0230-area.js |
| computeAreaOnly | 17591 | 95 | — | 0230-area.js |
| seriesY | 17688 | 11 | — | 0230-area.js |
| drawArea | 17699 | 88 | — | 0230-area.js |
| fmtK | 17788 | 5 | — | 0230-area.js |
| revState | 17794 | 4 | — | 0230-area.js |
| revUndoable | 17798 | 12 | — | 0230-area.js |
| revRestore | 17810 | 7 | — | 0230-area.js |
| revOpen | 17818 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17837 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17838 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17840 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17845 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17857 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17860 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17873 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17888 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17937 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17944 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17951 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17962 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17985 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18006 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18020 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18030 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18034 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18089 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18091 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18237 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18264 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18355 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18501 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18533 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18546 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18562 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18563 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18565 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18577 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18590 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18597 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18601 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18612 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18818 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18835 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19001 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19019 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19022 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19046 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19066 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19073 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19098 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19111 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19177 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19290 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19325 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19338 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19368 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19390 | 1 | — | 0260-volume.js |
| shapeTo3d | 19392 | 7 | — | 0260-volume.js |
| buildVolume3d | 19399 | 146 | — | 0260-volume.js |
| volumeAuto | 19547 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19559 | 7 | — | 0260-volume.js |
| drawSphere | 19568 | 26 | — | 0260-volume.js |
| clearVolume | 19595 | 8 | — | 0260-volume.js |
| setVolumeShade | 19605 | 15 | — | 0260-volume.js |
| solidNow | 19628 | 7 | — | 0260-volume.js |
| showSolidValues | 19635 | 17 | — | 0260-volume.js |
| solidRefresh | 19653 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19658 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19665 | 30 | — | 0260-volume.js |
| volumeSetup | 19696 | 10 | — | 0260-volume.js |
| realRegion | 19716 | 10 | — | 0260-volume.js |
| findRealRegion | 19726 | 58 | — | 0260-volume.js |
| signChanges | 19785 | 9 | — | 0260-volume.js |
| polar | 19794 | 1 | — | 0260-volume.js |
| regionExpr | 19797 | 6 | — | 0260-volume.js |
| regionNumeric | 19805 | 10 | — | 0260-volume.js |
| regionDigits | 19816 | 1 | — | 0260-volume.js |
| regionExact | 19822 | 1 | — | 0260-volume.js |
| regionIntegral | 19825 | 8 | — | 0260-volume.js |
| aboutValue | 19834 | 1 | — | 0260-volume.js |
| computeVolume | 19837 | 32 | — | 0260-volume.js |
| encOffer | 19872 | 9 | — | 0260-volume.js |
| computeSurface | 19883 | 71 | — | 0260-volume.js |
| encD | 19977 | 1 | — | 0260-volume.js |
| encGrid | 19979 | 5 | — | 0260-volume.js |
| encParts | 19985 | 22 | — | 0260-volume.js |
| encEdge | 20009 | 14 | — | 0260-volume.js |
| nearSimples | 20024 | 12 | — | 0260-volume.js |
| nearSimple | 20036 | 1 | — | 0260-volume.js |
| shiftSq | 20038 | 1 | — | 0260-volume.js |
| encValues | 20040 | 1 | — | 0260-volume.js |
| encRound | 20042 | 39 | — | 0260-volume.js |
| encRect | 20083 | 33 | — | 0260-volume.js |
| encSum | 20118 | 28 | — | 0260-volume.js |
| encNumeric | 20148 | 6 | — | 0260-volume.js |
| encText | 20155 | 12 | — | 0260-volume.js |
| encExpr | 20169 | 13 | — | 0260-volume.js |
| encIntegral | 20184 | 20 | — | 0260-volume.js |
| encRegion | 20207 | 34 | — | 0260-volume.js |
| computeEnclosed | 20242 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20332 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20333 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20346 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20358 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20379 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20381 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20481 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20554 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20571 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20571 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20573 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20581 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20596 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20604 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20610 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20645 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20655 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20667 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20751 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20757 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20766 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20845 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20847 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20856 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20881 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20912 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20978 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20998 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21011 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21022 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21023 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21029 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21087 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21088 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21088 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21090 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21091 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21092 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21129 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21143 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21144 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21150 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21174 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21183 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21218 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21225 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21228 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21235 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21253 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21260 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21288 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21294 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21295 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21485 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21498 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21548 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21556 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21572 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21606 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21624 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21625 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21632 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21638 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21650 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21655 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21670 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21689 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21710 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21760 | 10 | — | 0290-3d-plot-1.js |
| labText | 21771 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21774 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21775 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21786 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21801 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21806 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21825 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21840 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21869 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21871 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21873 | 1 | — | 0290-3d-plot-1.js |
| digits | 21875 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21885 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21889 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21896 | 29 | — | 0290-3d-plot-1.js |
| digText | 21926 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21935 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21937 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21939 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21943 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21955 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22035 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22044 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22060 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22067 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22242 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22269 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22298 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22319 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22331 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22344 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22357 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22415 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22418 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22447 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22525 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22556 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22597 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22642 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22649 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22655 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22664 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22669 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22675 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22676 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22677 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22681 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22682 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22683 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22691 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22743 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22767 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22824 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22854 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22887 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22911 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22918 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22977 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22984 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23195 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23214 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23257 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23260 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23261 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23263 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23267 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23273 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23388 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23437 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23457 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23592 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23605 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23662 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23783 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23948 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23991 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24192 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24213 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24215 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24226 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24245 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24276 | 1 | — | 0310-3d-plot-3.js |
| pp | 24278 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24281 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24288 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24298 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24305 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24343 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24383 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24391 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24398 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24428 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24430 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24437 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24454 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24468 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24543 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24658 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24728 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24757 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24810 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24835 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24894 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24906 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25158 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25162 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25949 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25962 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25983 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26014 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26234 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26235 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26237 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26246 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26247 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26251 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26259 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26260 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26266 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26277 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26278 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26291 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26324 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26338 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26358 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26381 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26405 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26425 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26442 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26447 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26453 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26467 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26468 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26493 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26519 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26533 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26557 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26570 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26597 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27141 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27147 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27151 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27152 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27153 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27159 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27178 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27236 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27240 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27246 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27254 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27267 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27472 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27529 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27532 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27535 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27536 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27537 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27563 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27570 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27582 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27591 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27611 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27634 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27640 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27644 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27663 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27701 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27745 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27779 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27781 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27782 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27788 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27790 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27802 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27815 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27827 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27838 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27857 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27870 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27892 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27899 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27911 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27916 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27961 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27989 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28004 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28052 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28300 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28325 | 14 | — | 0380-user-definitions.js |
| noteNames | 28340 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28359 | 8 | — | 0380-user-definitions.js |
| noArgument | 28368 | 1 | — | 0380-user-definitions.js |
| savedForm | 28370 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28375 | 30 | — | 0380-user-definitions.js |
| renameDef | 28409 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28420 | 5 | — | 0380-user-definitions.js |
| defsNow | 28476 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28482 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28498 | 1 | — | 0380-user-definitions.js |
| openDefs | 28499 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28654 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28662 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28681 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28716 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28727 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28728 | 5 | — | 0400-history-search-selection.js |
| againFor | 28736 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28743 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28750 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28760 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28764 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28812 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28824 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28845 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28857 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28870 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28883 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28884 | 32 | — | 0400-history-search-selection.js |
| selKey | 28921 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28922 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28946 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28971 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28979 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29008 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29015 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29029 | 15 | — | 0400-history-search-selection.js |
| putSum | 29045 | 35 | — | 0400-history-search-selection.js |
| selMore | 29080 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29118 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29123 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29135 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29136 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29152 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29161 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29199 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29213 | 7 | — | 0410-memory-keys.js |
| showMemory | 29220 | 12 | — | 0410-memory-keys.js |
| memOp | 29238 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29258 | 1 | — | 0410-memory-keys.js |
| memRecall | 29267 | 3 | — | 0410-memory-keys.js |
| memAdd | 29272 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29346 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29351 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29366 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29384 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29399 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29416 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29421 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29438 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29448 | 5 | — | 0420-what-is-new.js |
| CARDS | 29455 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29466 | 5 | — | 0420-what-is-new.js |
| closeNews | 29473 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29474 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29518 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29541 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29542 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29545 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29556 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29558 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29586 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29592 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29600 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29605 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29614 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29664 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29666 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29682 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29692 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29702 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29710 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29712 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29733 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29755 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29773 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29782 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29799 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29802 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29808 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29817 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29827 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29838 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29863 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29867 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29874 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29895 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29896 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29910 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29916 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29922 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29937 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30041 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30048 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30076 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30082 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30091 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30098 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30105 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30111 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30116 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30121 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30122 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30123 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30132 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30137 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30148 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30155 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30179 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30182 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30196 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30197 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30206 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30237 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30247 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30252 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30255 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30258 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30262 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30273 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30292 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30546 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30563 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30565 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30573 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30577 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30584 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30593 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30600 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30607 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30630 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30631 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30635 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30647 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30661 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30723 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30756 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30843 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30860 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30865 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30871 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30909 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30911 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30913 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30916 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30923 | 1 | — | 0440-everyday-calculations.js |
| grown | 30926 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30931 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31045 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31047 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31087 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31097 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31099 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31099 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31101 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31103 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31106 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31110 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31110 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31112 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31113 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31114 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31118 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31131 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31135 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31136 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31140 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31200 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31208 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31215 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31230 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31294 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31393 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31467 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31518 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31595 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31639 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31649 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31711 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31718 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31720 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31740 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31741 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31742 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31744 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31747 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31748 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31794 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31809 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31813 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31819 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31825 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31872 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31888 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31890 | 5 | — | 0460-statistics-1.js |
| statNum | 31896 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31911 | 5 | — | 0460-statistics-1.js |
| statVal | 31920 | 4 | — | 0460-statistics-1.js |
| statPlain | 31932 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31943 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31955 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31967 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31980 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31987 | 4 | — | 0460-statistics-1.js |
| statMedian | 31997 | 1 | — | 0460-statistics-1.js |
| statSum | 32001 | 5 | — | 0460-statistics-1.js |
| statDevs | 32008 | 4 | — | 0460-statistics-1.js |
| statOne | 32013 | 17 | — | 0460-statistics-1.js |
| allSame | 32033 | 1 | — | 0460-statistics-1.js |
| statLine | 32036 | 17 | — | 0460-statistics-1.js |
| statR2 | 32056 | 9 | — | 0460-statistics-1.js |
| statModels | 32066 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32191 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32205 | 1 | — | 0460-statistics-1.js |
| notePut | 32206 | 1 | — | 0460-statistics-1.js |
| noteSum | 32207 | 1 | — | 0460-statistics-1.js |
| cellPut | 32210 | 1 | — | 0460-statistics-1.js |
| cellSum | 32211 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32212 | 21 | — | 0460-statistics-1.js |
| slipKey | 32261 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32263 | 155 | — | 0460-statistics-1.js |
| importDecode | 32435 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32453 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32474 | 7 | — | 0460-statistics-1.js |
| importParse | 32482 | 33 | — | 0460-statistics-1.js |
| importFailText | 32515 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32529 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32544 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32620 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32644 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32650 | 2 | — | 0460-statistics-1.js |
| noteWord | 32654 | 1 | — | 0460-statistics-1.js |
| noteUses | 32656 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32670 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33383 | 9 | — | 0470-statistics-2.js |
| DISTS | 33393 | 7 | — | 0470-statistics-2.js |
| distCheck | 33402 | 7 | — | 0470-statistics-2.js |
| distPdf | 33410 | 14 | — | 0470-statistics-2.js |
| distMoments | 33445 | 7 | — | 0470-statistics-2.js |
| distRange | 33452 | 8 | — | 0470-statistics-2.js |
| distExpr | 33466 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33481 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33501 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33544 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33572 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33588 | 8 | — | 0470-statistics-2.js |
| tickNum | 33596 | 1 | — | 0470-statistics-2.js |
| binStep | 33600 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33611 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33613 | 1 | — | 0470-statistics-2.js |
| statsNow | 33619 | 1 | — | 0470-statistics-2.js |
| statsWith | 33626 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33638 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33661 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33675 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34431 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34437 | 5 | — | 0470-statistics-2.js |
| unitKind | 34455 | 1 | — | 0470-statistics-2.js |
| convUnits | 34458 | 1 | — | 0470-statistics-2.js |
| unitShort | 34460 | 1 | — | 0470-statistics-2.js |
| unitName | 34462 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34464 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34465 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34467 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34469 | 4 | — | 0470-statistics-2.js |
| plainText | 34479 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34481 | 6 | — | 0470-statistics-2.js |
| currencySign | 34488 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34495 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34501 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34503 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34506 | 1 | — | 0470-statistics-2.js |
| unitParts | 34508 | 13 | — | 0470-statistics-2.js |
| unitWords | 34522 | 1 | — | 0470-statistics-2.js |
| unitFind | 34524 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34546 | 33 | — | 0470-statistics-2.js |
| openConverter | 34581 | 5 | — | 0470-statistics-2.js |
| convertPane | 34593 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34600 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35064 | 7 | — | 0480-tools-1.js |
| toolTexts | 35076 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35089 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35098 | 4 | — | 0480-tools-1.js |
| toolMoment | 35107 | 1 | — | 0480-tools-1.js |
| toolCopy | 35108 | 1 | — | 0480-tools-1.js |
| toolKeep | 35109 | 1 | — | 0480-tools-1.js |
| toolMemo | 35111 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35112 | 1 | — | 0480-tools-1.js |
| itApi | 35113 | 8 | — | 0480-tools-1.js |
| loadCAD | 35122 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35128 | 4 | — | 0480-tools-1.js |
| cadApi | 35132 | 12 | — | 0480-tools-1.js |
| openCAD | 35144 | 4 | — | 0480-tools-1.js |
| pickCad | 35150 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35175 | 8 | — | 0480-tools-1.js |
| cadArrived | 35183 | 26 | — | 0480-tools-1.js |
| loadAR | 35210 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35213 | 4 | — | 0480-tools-1.js |
| arApi | 35219 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35226 | 3 | — | 0480-tools-1.js |
| loadTech | 35232 | 4 | — | 0480-tools-1.js |
| jsonOf | 35236 | 1 | — | 0480-tools-1.js |
| techApi | 35237 | 23 | — | 0480-tools-1.js |
| openTech | 35260 | 3 | — | 0480-tools-1.js |
| openToolLine | 35264 | 1 | — | 0480-tools-1.js |
| itKindOf | 35269 | 17 | — | 0480-tools-1.js |
| itWork | 35286 | 4 | — | 0480-tools-1.js |
| itPreview | 35291 | 8 | — | 0480-tools-1.js |
| itCommit | 35300 | 13 | — | 0480-tools-1.js |
| updateItBand | 35316 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35332 | 3 | — | 0480-tools-1.js |
| useTool | 35335 | 12 | — | 0480-tools-1.js |
| toolRow | 35347 | 5 | — | 0480-tools-1.js |
| openTools | 35353 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35423 | 2 | — | 0480-tools-1.js |
| PV | 35426 | 23 | — | 0480-tools-1.js |
| PHYS | 35451 | 146 | — | 0480-tools-1.js |
| typedSig | 35599 | 8 | — | 0480-tools-1.js |
| sigRound | 35611 | 17 | — | 0480-tools-1.js |
| unitShow | 35629 | 1 | — | 0480-tools-1.js |
| supNum | 35630 | 1 | — | 0480-tools-1.js |
| unitDim | 35633 | 8 | — | 0480-tools-1.js |
| closedExpr | 35644 | 1 | — | 0480-tools-1.js |
| physValue | 35645 | 16 | — | 0480-tools-1.js |
| physParse | 35662 | 6 | — | 0480-tools-1.js |
| physAsk | 35681 | 1 | — | 0480-tools-1.js |
| physGate | 35683 | 25 | — | 0480-tools-1.js |
| physSolve | 35708 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35760 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35957 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35958 | 1 | — | 0480-tools-1.js |
| prRng | 35961 | 5 | — | 0480-tools-1.js |
| prGcd | 35966 | 1 | — | 0480-tools-1.js |
| prQ | 35967 | 1 | — | 0480-tools-1.js |
| prQtext | 35968 | 1 | — | 0480-tools-1.js |
| prPoly | 35971 | 9 | — | 0480-tools-1.js |
| prMake | 35981 | 75 | — | 0480-tools-1.js |
| prSteps | 36057 | 1 | — | 0480-tools-1.js |
| prAsk | 36058 | 6 | — | 0480-tools-1.js |
| prAnswer | 36065 | 8 | — | 0480-tools-1.js |
| prParts | 36074 | 7 | — | 0480-tools-1.js |
| prJudge | 36082 | 23 | — | 0480-tools-1.js |
| prHint | 36106 | 11 | — | 0480-tools-1.js |
| prRedo | 36117 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36118 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36119 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36123 | 2 | — | 0480-tools-1.js |
| prIsIT | 36125 | 1 | — | 0480-tools-1.js |
| prSub | 36126 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36127 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36128 | 76 | — | 0480-tools-1.js |
| prAskIT | 36204 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36230 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36242 | 18 | — | 0480-tools-1.js |
| prHintIT | 36261 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36289 | 32 | — | 0480-tools-1.js |
| itGoName | 36437 | 6 | — | 0490-tools-2.js |
| itGo | 36443 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36448 | 23 | — | 0490-tools-2.js |
| openITIndex | 36471 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36485 | 13 | — | 0490-tools-2.js |
| prPrint | 36498 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36508 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36618 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36702 | 1 | — | 0490-tools-2.js |
| cardOf | 36711 | 1 | — | 0490-tools-2.js |
| levelName | 36712 | 1 | — | 0490-tools-2.js |
| openLearn | 36713 | 31 | — | 0490-tools-2.js |
| cardGraph | 36745 | 37 | — | 0490-tools-2.js |
| cardExample | 36786 | 18 | — | 0490-tools-2.js |
| cardSection | 36804 | 1 | — | 0490-tools-2.js |
| symLearned | 36821 | 1 | — | 0490-tools-2.js |
| symDictInto | 36822 | 25 | — | 0490-tools-2.js |
| symExample | 36851 | 7 | — | 0490-tools-2.js |
| symSlider | 36859 | 28 | — | 0490-tools-2.js |
| openSymCard | 36888 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36915 | 33 | — | 0490-tools-2.js |
| openCard | 36949 | 35 | — | 0490-tools-2.js |
| autoArgs | 36985 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36986 | 27 | — | 0490-tools-2.js |
| keyWhere | 37017 | 8 | — | 0490-tools-2.js |
| howShown | 37025 | 1 | — | 0490-tools-2.js |
| howGo | 37026 | 1 | — | 0490-tools-2.js |
| howRow | 37027 | 9 | — | 0490-tools-2.js |
| cardForLine | 37037 | 24 | — | 0490-tools-2.js |
| cardKeys | 37062 | 1 | — | 0490-tools-2.js |
| cardHow | 37067 | 7 | — | 0490-tools-2.js |
| lsE | 37075 | 1 | — | 0490-tools-2.js |
| lsS | 37076 | 1 | — | 0490-tools-2.js |
| ownText | 37078 | 1 | — | 0490-tools-2.js |
| lessonFill | 37089 | 10 | — | 0490-tools-2.js |
| prHow | 37101 | 1 | — | 0490-tools-2.js |
| unitSheet | 37104 | 10 | — | 0490-tools-2.js |
| newestLine | 37117 | 1 | — | 0490-tools-2.js |
| openToolId | 37118 | 1 | — | 0490-tools-2.js |
| open3dTry | 37120 | 7 | — | 0490-tools-2.js |
| needLine | 37127 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37128 | 36 | — | 0490-tools-2.js |
| openAppCard | 37164 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37183 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37188 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37196 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37206 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37240 | 8 | — | 0500-lists.js |
| openLists | 37248 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37272 | 2 | — | 0510-result-actions.js |
| copyActs | 37274 | 1 | — | 0510-result-actions.js |
| valueSheet | 37275 | 6 | — | 0510-result-actions.js |
| resultSheet | 37289 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37302 | 7 | — | 0510-result-actions.js |
| keepResult | 37317 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37327 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37508 | 24 | — | 0520-settings.js |
| openSettings | 37532 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37741 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37783 | 1 | — | 0520-settings.js |
| updateChips | 37784 | 12 | — | 0520-settings.js |
| fitBar | 37804 | 6 | — | 0520-settings.js |
| fitEntry | 37829 | 33 | — | 0520-settings.js |
| fieldInSight | 37864 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37874 | 10 | — | 0520-settings.js |
| precisionOther | 37885 | 6 | — | 0520-settings.js |
| cycle | 37891 | 7 | — | 0520-settings.js |
| quickNow | 37902 | 1 | — | 0520-settings.js |
| quickSheet | 37903 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37925 | 6 | — | 0520-settings.js |
| saveSettings | 37936 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37954 | 5 | — | 0530-about.js |
| shareApp | 37960 | 6 | — | 0530-about.js |
| sendFeedback | 37968 | 9 | — | 0530-about.js |
| openAbout | 37977 | 53 | — | 0530-about.js |
| loadLicenses | 38031 | 10 | — | 0530-about.js |
| openLicenses | 38041 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38070 | 1 | — | 0540-pro.js |
| proPrompt | 38076 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38113 | 5 | — | 0540-pro.js |
| openTerms | 38121 | 1 | — | 0540-pro.js |
| cautionLine | 38127 | 4 | — | 0540-pro.js |
| joinSentences | 38132 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38137 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38149 | 1 | — | 0540-pro.js |
| PRO_LINE | 38151 | 24 | — | 0540-pro.js |
| PRO_INFO | 38176 | 32 | — | 0540-pro.js |
| proFeatures | 38212 | 7 | — | 0540-pro.js |
| proIco | 38242 | 6 | — | 0540-pro.js |
| freeFeatures | 38249 | 6 | — | 0540-pro.js |
| openPro | 38255 | 7 | — | 0540-pro.js |
| proStrip | 38266 | 18 | — | 0540-pro.js |
| fillPro | 38284 | 78 | — | 0540-pro.js |
| buyPro | 38362 | 4 | — | 0540-pro.js |
| restorePro | 38366 | 5 | — | 0540-pro.js |
| proChanged | 38372 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38388 | 30 | — | 0550-export.js |
| plainNumber | 38423 | 4 | — | 0550-export.js |
| clearHistImport | 38435 | 4 | histImport | 0550-export.js |
| importHistory | 38439 | 6 | histImport | 0550-export.js |
| csvContext | 38460 | 6 | — | 0550-export.js |
| readContext | 38466 | 13 | — | 0550-export.js |
| mapSnapshot | 38479 | 1 | — | 0550-export.js |
| fitFormOk | 38484 | 1 | — | 0550-export.js |
| histArith | 38485 | 1 | — | 0550-export.js |
| histValueOk | 38486 | 1 | — | 0550-export.js |
| saysExact | 38489 | 1 | — | 0550-export.js |
| keptValueOk | 38490 | 1 | — | 0550-export.js |
| histDec | 38498 | 1 | — | 0550-export.js |
| histValueCell | 38517 | 1 | — | 0550-export.js |
| histSolFits | 38520 | 9 | — | 0550-export.js |
| histValueFits | 38532 | 21 | — | 0550-export.js |
| histToolFromFile | 38557 | 15 | — | 0550-export.js |
| exprForm | 38576 | 1 | — | 0550-export.js |
| histKeyExpr | 38577 | 1 | — | 0550-export.js |
| histFromComma | 38579 | 7 | — | 0550-export.js |
| histFromFile | 38590 | 6 | — | 0550-export.js |
| histExprFromFile | 38599 | 4 | — | 0550-export.js |
| histMinute | 38605 | 1 | — | 0550-export.js |
| histFileSame | 38618 | 23 | — | 0550-export.js |
| histAnswerKey | 38644 | 6 | — | 0550-export.js |
| histSameLine | 38653 | 2 | — | 0550-export.js |
| renumberRead | 38659 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38674 | 6 | — | 0550-export.js |
| parseHistoryFile | 38681 | 102 | — | 0550-export.js |
| histCsvKey | 38809 | 1 | — | 0550-export.js |
| readHistoryFile | 38818 | 85 | histPinned | 0550-export.js |
| historyFileText | 38907 | 1 | — | 0550-export.js |
| exportHistory | 38910 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38934 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38939 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38947 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38957 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38963 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38972 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38990 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39020 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39043 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39055 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39066 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39107 | 7 | — | 0570-back-pause.js |
| resetKeys | 39118 | 5 | — | 0570-back-pause.js |
| resetSheet | 39123 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39148 | 12 | — | 0570-back-pause.js |
| undoReady | 39162 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39166 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39168 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39171 | 7 | — | 0570-back-pause.js |
| resetAll | 39178 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39208 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39217 | 23 | — | 0570-back-pause.js |
| defsOf | 39240 | 1 | — | 0570-back-pause.js |
| namesGone | 39242 | 10 | — | 0570-back-pause.js |
| putBackLater | 39255 | 7 | — | 0570-back-pause.js |
| lostSheet | 39264 | 10 | — | 0570-back-pause.js |
| resetUndo | 39274 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39335 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39344 | 4 | — | 0570-back-pause.js |
| plainObj | 39348 | 1 | — | 0570-back-pause.js |
| keptInner | 39350 | 1 | — | 0570-back-pause.js |
| nameOk | 39352 | 1 | — | 0570-back-pause.js |
| textOk | 39353 | 1 | — | 0570-back-pause.js |
| defVarOk | 39354 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39355 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39358 | 2 | — | 0570-back-pause.js |
| backupValue | 39361 | 57 | — | 0570-back-pause.js |
| backupCheck | 39421 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39470 | 4 | — | 0570-back-pause.js |
| utf8Size | 39495 | 10 | — | 0570-back-pause.js |
| megabytes | 39505 | 1 | — | 0570-back-pause.js |
| groupedInt | 39506 | 1 | — | 0570-back-pause.js |
| backupOver | 39508 | 35 | — | 0570-back-pause.js |
| backupData | 39544 | 24 | — | 0570-back-pause.js |
| backupExport | 39568 | 31 | — | 0570-back-pause.js |
| backupSaved | 39600 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39614 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39632 | 13 | — | 0570-back-pause.js |
| backupArrived | 39646 | 7 | — | 0570-back-pause.js |
| backupSheet | 39654 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39684 | 1 | — | 0570-back-pause.js |
| defineEach | 39686 | 13 | — | 0570-back-pause.js |
| backupApply | 39699 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39750 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39751 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39784 | 3 | — | 0580-boot.js |
| activeSkin | 39787 | 1 | — | 0580-boot.js |
| skinFace | 39789 | 6 | — | 0580-boot.js |
| openSettingAt | 39796 | 8 | — | 0580-boot.js |
| openThemes | 39805 | 5 | — | 0580-boot.js |
| closeSkinTip | 39815 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39816 | 21 | skinTip | 0580-boot.js |
| tellBars | 39840 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39850 | 7 | — | 0580-boot.js |
| addKeyHint | 39858 | 4 | — | 0580-boot.js |
| syncKeyHints | 39862 | 6 | — | 0580-boot.js |
| fitKeyHints | 39870 | 13 | — | 0580-boot.js |
| applyTheme | 39884 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39915 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39940 | 18 | — | 0580-boot.js |
| chooseLanguage | 39961 | 5 | — | 0580-boot.js |
| langAutoLabel | 39967 | 5 | — | 0580-boot.js |
| langAutoNote | 39972 | 1 | — | 0580-boot.js |
| setLanguage | 39973 | 27 | — | 0580-boot.js |
| laterScript | 40029 | 23 | — | 0580-boot.js |
| holdTaps | 40054 | 18 | — | 0580-boot.js |
| readKatex | 40073 | 19 | — | 0580-boot.js |
| wordsMoved | 40096 | 7 | — | 0580-boot.js |
| afterStart | 40103 | 1 | — | 0580-boot.js |
| boot | 40104 | 38 | — | 0580-boot.js |
| startEngine | 40144 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40146 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40193 | 7 | — | 0580-boot.js |
