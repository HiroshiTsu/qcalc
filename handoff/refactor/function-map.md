# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,227、ページの関数の一番上の関数 1,843、共有の変数（let）118。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25163 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33676 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32671 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26598 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5991 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34601 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30293 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24907 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28053 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15187 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37533 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18613 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27268 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23992 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9989 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21296 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35761 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22985 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22068 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18836 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12534 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23784 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32264 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28500 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19400 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35452 | 146 | tools | 0480-tools-1.js |
| revShells | 18092 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18356 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5289 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15907 | 134 | sliders (1.15.0) | 0190-sliders.js |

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
| ratesTime | 28681 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9114 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28824 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32543 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1964 | 63 | 2 | keepLine, releaseKept |
| histSel | 1941 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1969 | 8 | 2 | liveCell, liveCellOff |
| page | 2245 | 8 | 2 | setPage, settingsChanged |
| sugData | 13895 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1943 | 5 | 2 | memAdd, memOp |
| backupTip | 39750 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1941 | 4 | 2 | closeNews, showNews |
| fromBand | 1970 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5913 | 4 | 2 | commit, commitWork |
| stopping | 5913 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39815 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1969 | 2 | 2 | liveCell, liveCellOff |
| refitT | 969 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1055 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3730 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5913 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13216 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13895 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38433 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39055 | 1 | 2 | fileSaved, saveText |
| S | 1018 | 80 | 1 | openSettings |
| NF | 1087 | 46 | 1 | applyNumFmt |
| commaMode | 1087 | 32 | 1 | applyNumFmt |
| engineReady | 3730 | 13 | 1 | tryEngine |
| ansNos | 1799 | 10 | 1 | setAnsNos |
| PRO | 1339 | 6 | 1 | proChanged |
| dualKeys | 2478 | 6 | 1 | applyDualKeys |
| rpnKeys | 2433 | 5 | 1 | buildKeypad |
| digitsSeen | 29702 | 4 | 1 | digitsMark |
| histQuery | 1941 | 3 | 1 | closeHistSearch |
| histReveal | 1973 | 3 | 1 | revealHistLine |
| histTouching | 1983 | 3 | 1 | histTouchEnd |
| pinch | 2094 | 3 | 1 | bindPinch |
| engineName | 37945 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2592 | 2 | 1 | progBand |
| rpnEl | 2792 | 2 | 1 | rpnPaint |
| previewTimer | 3730 | 2 | 1 | exprChanged |
| busyTimer | 5913 | 2 | 1 | commitWork |
| flashTimer | 6284 | 2 | 1 | flashRecorded |
| iRad | 16322 | 2 | 1 | computeCurveSolid |
| engineError | 37945 | 2 | 1 | tryEngine |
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
| conversionChips | 14072 | 13 | — | 0170-catalogs.js |
| nameChips | 14087 | 40 | — | 0170-catalogs.js |
| ownChips | 14128 | 7 | — | 0170-catalogs.js |
| unitCategory | 14136 | 4 | — | 0170-catalogs.js |
| showSuggest | 14140 | 11 | — | 0170-catalogs.js |
| applySuggest | 14152 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14178 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14220 | 62 | — | 0170-catalogs.js |
| argContext | 14288 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14306 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14343 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14377 | 1 | — | 0180-plot.js |
| topParts | 14379 | 12 | — | 0180-plot.js |
| topEquals | 14392 | 9 | — | 0180-plot.js |
| polarText | 14402 | 1 | — | 0180-plot.js |
| lineItems | 14404 | 28 | — | 0180-plot.js |
| equal2dKey | 14436 | 1 | — | 0180-plot.js |
| equal2dFor | 14437 | 9 | — | 0180-plot.js |
| plotItems | 14446 | 7 | — | 0180-plot.js |
| itemDefines | 14456 | 1 | — | 0180-plot.js |
| boxKind | 14471 | 1 | — | 0180-plot.js |
| tRange | 14473 | 1 | — | 0180-plot.js |
| sampleCurve | 14475 | 28 | — | 0180-plot.js |
| marchCells | 14505 | 48 | — | 0180-plot.js |
| gridAxis | 14553 | 1 | — | 0180-plot.js |
| computeImplicit | 14555 | 50 | — | 0180-plot.js |
| implicitWindow | 14606 | 8 | — | 0180-plot.js |
| shownExpr | 14617 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14629 | 1 | — | 0190-sliders.js |
| fkLetters | 14632 | 4 | — | 0190-sliders.js |
| sliderLetters | 14636 | 10 | — | 0190-sliders.js |
| withSliders | 14647 | 4 | — | 0190-sliders.js |
| sliderOf | 14654 | 9 | — | 0190-sliders.js |
| sliderSet | 14663 | 5 | — | 0190-sliders.js |
| sliderValues | 14668 | 5 | — | 0190-sliders.js |
| sliderShown | 14673 | 1 | — | 0190-sliders.js |
| sliderBox | 14676 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14804 | 22 | — | 0190-sliders.js |
| sliderGif | 14828 | 39 | — | 0190-sliders.js |
| frameWithBand | 14868 | 12 | — | 0190-sliders.js |
| closedCurve | 14882 | 6 | — | 0190-sliders.js |
| selfCrossings | 14894 | 35 | — | 0190-sliders.js |
| crossesItself | 14929 | 40 | — | 0190-sliders.js |
| polarCover | 14978 | 42 | — | 0190-sliders.js |
| overlapShare | 15020 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15060 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15091 | 1 | — | 0190-sliders.js |
| curveValue | 15092 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15113 | 23 | — | 0190-sliders.js |
| computeCurves | 15136 | 12 | — | 0190-sliders.js |
| curvesBox | 15149 | 8 | — | 0190-sliders.js |
| drawCurves | 15157 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15177 | 10 | — | 0190-sliders.js |
| openPlot | 15187 | 213 | — | 0190-sliders.js |
| openPlotWith | 15408 | 30 | — | 0190-sliders.js |
| askEngine | 15443 | 4 | — | 0190-sliders.js |
| askNumber | 15452 | 4 | — | 0190-sliders.js |
| askText | 15458 | 1 | — | 0190-sliders.js |
| withoutC | 15462 | 8 | — | 0190-sliders.js |
| applyPending | 15471 | 45 | — | 0190-sliders.js |
| compute | 15530 | 100 | — | 0190-sliders.js |
| autoView | 15630 | 50 | — | 0190-sliders.js |
| ctlRoom | 15681 | 4 | — | 0190-sliders.js |
| withoutRoom | 15686 | 5 | — | 0190-sliders.js |
| gifRoom | 15692 | 5 | — | 0190-sliders.js |
| niceStep | 15697 | 6 | — | 0190-sliders.js |
| fmt | 15704 | 7 | — | 0190-sliders.js |
| gridValues | 15713 | 8 | — | 0190-sliders.js |
| viewOk | 15722 | 4 | — | 0190-sliders.js |
| draw | 15726 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15837 | 27 | — | 0190-sliders.js |
| shortValue | 15866 | 10 | — | 0190-sliders.js |
| zoom | 15876 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15907 | 134 | — | 0190-sliders.js |
| showPoint | 16041 | 22 | — | 0190-sliders.js |
| setItems | 16064 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16096 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16144 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16145 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16150 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16169 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16173 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16174 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16189 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16218 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16232 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16257 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16326 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16328 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16332 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16344 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16358 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16364 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16373 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16399 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16417 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16441 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16453 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16462 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16465 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16467 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16475 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16495 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16518 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16526 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16528 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16542 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16568 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16570 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16576 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16598 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16600 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16620 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16643 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16649 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16657 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16679 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16710 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16716 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16726 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16758 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16778 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16780 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16790 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16808 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16816 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16825 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16855 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16867 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16880 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16882 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16887 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16893 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16894 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16896 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16897 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16904 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16914 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16922 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16974 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16995 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 17000 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17008 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17023 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17055 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17124 | 65 | — | 0230-area.js |
| syncAreaBox | 17190 | 8 | — | 0230-area.js |
| setAreaOpen | 17200 | 11 | — | 0230-area.js |
| revToggled | 17213 | 11 | — | 0230-area.js |
| revFailed | 17232 | 6 | — | 0230-area.js |
| revLit | 17238 | 1 | — | 0230-area.js |
| revTo3d | 17239 | 25 | — | 0230-area.js |
| revHint | 17266 | 13 | — | 0230-area.js |
| revReady | 17281 | 7 | — | 0230-area.js |
| buildShapes | 17292 | 27 | — | 0230-area.js |
| buildShapes2d | 17319 | 1 | — | 0230-area.js |
| drawShape2d | 17322 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17334 | 23 | — | 0230-area.js |
| areaG | 17357 | 1 | — | 0230-area.js |
| areaTyped | 17361 | 1 | — | 0230-area.js |
| areaPairChanged | 17362 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17434 | 16 | — | 0230-area.js |
| findCrossings | 17454 | 52 | — | 0230-area.js |
| crossingsOver | 17509 | 12 | — | 0230-area.js |
| short | 17522 | 1 | — | 0230-area.js |
| splitRoots | 17524 | 8 | — | 0230-area.js |
| computeArea | 17535 | 12 | — | 0230-area.js |
| areaNotDrawn | 17548 | 10 | — | 0230-area.js |
| areaKey | 17559 | 4 | — | 0230-area.js |
| showAreaMode | 17563 | 7 | — | 0230-area.js |
| setAreaMode | 17570 | 11 | — | 0230-area.js |
| revealArea | 17582 | 9 | — | 0230-area.js |
| computeAreaOnly | 17592 | 95 | — | 0230-area.js |
| seriesY | 17689 | 11 | — | 0230-area.js |
| drawArea | 17700 | 88 | — | 0230-area.js |
| fmtK | 17789 | 5 | — | 0230-area.js |
| revState | 17795 | 4 | — | 0230-area.js |
| revUndoable | 17799 | 12 | — | 0230-area.js |
| revRestore | 17811 | 7 | — | 0230-area.js |
| revOpen | 17819 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17838 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17839 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17841 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17846 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17858 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17861 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17874 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17889 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17938 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17945 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17952 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17963 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17986 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18007 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18021 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18031 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18035 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18090 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18092 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18238 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18265 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18356 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18502 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18534 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18547 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18563 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18564 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18566 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18578 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18591 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18598 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18602 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18613 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18819 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18836 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 19002 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19020 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19023 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19047 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19067 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19074 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19099 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19112 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19178 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19291 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19326 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19339 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19369 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19391 | 1 | — | 0260-volume.js |
| shapeTo3d | 19393 | 7 | — | 0260-volume.js |
| buildVolume3d | 19400 | 146 | — | 0260-volume.js |
| volumeAuto | 19548 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19560 | 7 | — | 0260-volume.js |
| drawSphere | 19569 | 26 | — | 0260-volume.js |
| clearVolume | 19596 | 8 | — | 0260-volume.js |
| setVolumeShade | 19606 | 15 | — | 0260-volume.js |
| solidNow | 19629 | 7 | — | 0260-volume.js |
| showSolidValues | 19636 | 17 | — | 0260-volume.js |
| solidRefresh | 19654 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19659 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19666 | 30 | — | 0260-volume.js |
| volumeSetup | 19697 | 10 | — | 0260-volume.js |
| realRegion | 19717 | 10 | — | 0260-volume.js |
| findRealRegion | 19727 | 58 | — | 0260-volume.js |
| signChanges | 19786 | 9 | — | 0260-volume.js |
| polar | 19795 | 1 | — | 0260-volume.js |
| regionExpr | 19798 | 6 | — | 0260-volume.js |
| regionNumeric | 19806 | 10 | — | 0260-volume.js |
| regionDigits | 19817 | 1 | — | 0260-volume.js |
| regionExact | 19823 | 1 | — | 0260-volume.js |
| regionIntegral | 19826 | 8 | — | 0260-volume.js |
| aboutValue | 19835 | 1 | — | 0260-volume.js |
| computeVolume | 19838 | 32 | — | 0260-volume.js |
| encOffer | 19873 | 9 | — | 0260-volume.js |
| computeSurface | 19884 | 71 | — | 0260-volume.js |
| encD | 19978 | 1 | — | 0260-volume.js |
| encGrid | 19980 | 5 | — | 0260-volume.js |
| encParts | 19986 | 22 | — | 0260-volume.js |
| encEdge | 20010 | 14 | — | 0260-volume.js |
| nearSimples | 20025 | 12 | — | 0260-volume.js |
| nearSimple | 20037 | 1 | — | 0260-volume.js |
| shiftSq | 20039 | 1 | — | 0260-volume.js |
| encValues | 20041 | 1 | — | 0260-volume.js |
| encRound | 20043 | 39 | — | 0260-volume.js |
| encRect | 20084 | 33 | — | 0260-volume.js |
| encSum | 20119 | 28 | — | 0260-volume.js |
| encNumeric | 20149 | 6 | — | 0260-volume.js |
| encText | 20156 | 12 | — | 0260-volume.js |
| encExpr | 20170 | 13 | — | 0260-volume.js |
| encIntegral | 20185 | 20 | — | 0260-volume.js |
| encRegion | 20208 | 34 | — | 0260-volume.js |
| computeEnclosed | 20243 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20333 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20334 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20347 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20359 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20380 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20382 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20482 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20555 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20572 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20572 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20574 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20582 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20597 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20605 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20611 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20646 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20656 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20668 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20752 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20758 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20767 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20846 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20848 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20857 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20882 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20913 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20979 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20999 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21012 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21023 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21024 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21030 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21088 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21090 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21091 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21092 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21093 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21130 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21144 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21145 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21151 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21175 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21184 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21219 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21226 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21229 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21236 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21254 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21261 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21289 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21295 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21296 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21486 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21499 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21549 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21557 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21573 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21607 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21625 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21626 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21633 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21639 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21651 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21656 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21671 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21690 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21711 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21761 | 10 | — | 0290-3d-plot-1.js |
| labText | 21772 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21775 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21776 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21787 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21802 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21807 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21826 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21841 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21870 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21872 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21874 | 1 | — | 0290-3d-plot-1.js |
| digits | 21876 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21886 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21890 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21897 | 29 | — | 0290-3d-plot-1.js |
| digText | 21927 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21936 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21938 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21940 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21944 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21956 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22036 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22045 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22061 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22068 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22243 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22270 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22299 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22320 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22332 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22345 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22358 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22416 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22419 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22448 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22526 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22557 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22598 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22643 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22650 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22656 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22665 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22670 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22676 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22677 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22678 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22682 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22683 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22684 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22692 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22744 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22768 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22825 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22855 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22888 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22912 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22919 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22978 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22985 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23196 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23215 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23258 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23261 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23262 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23264 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23268 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23274 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23389 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23438 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23458 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23593 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23606 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23663 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23784 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23949 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23992 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24193 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24214 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24216 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24227 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24246 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24277 | 1 | — | 0310-3d-plot-3.js |
| pp | 24279 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24282 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24289 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24299 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24306 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24344 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24384 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24392 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24399 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24429 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24431 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24438 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24455 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24469 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24544 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24659 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24729 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24758 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24811 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24836 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24895 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24907 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25159 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25163 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25950 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25963 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25984 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26015 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26235 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26236 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26238 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26247 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26248 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26252 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26260 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26261 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26267 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26278 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26279 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26292 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26325 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26339 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26359 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26382 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26406 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26426 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26443 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26448 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26454 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26468 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26469 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26494 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26520 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26534 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26558 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26571 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26598 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27142 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27148 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27152 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27153 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27154 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27160 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27179 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27237 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27241 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27247 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27255 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27268 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27473 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27530 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27533 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27536 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27537 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27538 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27564 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27571 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27583 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27592 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27612 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27635 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27641 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27645 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27664 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27702 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27746 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27780 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27782 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27783 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27789 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27791 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27803 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27816 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27828 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27839 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27858 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27871 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27893 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27900 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27912 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27917 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27962 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27990 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28005 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28053 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28301 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28326 | 14 | — | 0380-user-definitions.js |
| noteNames | 28341 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28360 | 8 | — | 0380-user-definitions.js |
| noArgument | 28369 | 1 | — | 0380-user-definitions.js |
| savedForm | 28371 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28376 | 30 | — | 0380-user-definitions.js |
| renameDef | 28410 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28421 | 5 | — | 0380-user-definitions.js |
| defsNow | 28477 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28483 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28499 | 1 | — | 0380-user-definitions.js |
| openDefs | 28500 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28655 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28663 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28682 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28717 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28728 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28729 | 5 | — | 0400-history-search-selection.js |
| againFor | 28737 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28744 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28751 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28761 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28765 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28813 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28825 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28846 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28858 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28871 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28884 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28885 | 32 | — | 0400-history-search-selection.js |
| selKey | 28922 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28923 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28947 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28972 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28980 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 29009 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29016 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29030 | 15 | — | 0400-history-search-selection.js |
| putSum | 29046 | 35 | — | 0400-history-search-selection.js |
| selMore | 29081 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29119 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29124 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29136 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29137 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29153 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29162 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29200 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29214 | 7 | — | 0410-memory-keys.js |
| showMemory | 29221 | 12 | — | 0410-memory-keys.js |
| memOp | 29239 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29259 | 1 | — | 0410-memory-keys.js |
| memRecall | 29268 | 3 | — | 0410-memory-keys.js |
| memAdd | 29273 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29347 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29352 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29367 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29385 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29400 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29417 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29422 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29439 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29449 | 5 | — | 0420-what-is-new.js |
| CARDS | 29456 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29467 | 5 | — | 0420-what-is-new.js |
| closeNews | 29474 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29475 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29519 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29542 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29543 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29546 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29557 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29559 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29587 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29593 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29601 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29606 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29615 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29665 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29667 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29683 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29693 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29703 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29711 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29713 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29734 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29756 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29774 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29783 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29800 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29803 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29809 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29818 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29828 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29839 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29864 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29868 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29875 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29896 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29897 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29911 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29917 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29923 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29938 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30042 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30049 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30077 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30083 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30092 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30099 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30106 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30112 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30117 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30122 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30123 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30124 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30133 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30138 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30149 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30156 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30180 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30183 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30197 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30198 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30207 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30238 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30248 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30253 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30256 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30259 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30263 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30274 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30293 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30547 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30564 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30566 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30574 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30578 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30585 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30594 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30601 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30608 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30631 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30632 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30636 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30648 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30662 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30724 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30757 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30844 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30861 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30866 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30872 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30910 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30912 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30914 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30917 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30924 | 1 | — | 0440-everyday-calculations.js |
| grown | 30927 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30932 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31046 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31048 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31088 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31095 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31097 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31098 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31100 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31102 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31104 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31107 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31111 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31111 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31113 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31114 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31115 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31119 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31132 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31136 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31137 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31141 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31201 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31209 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31216 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31231 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31295 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31394 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31468 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31519 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31596 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31640 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31650 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31712 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31719 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31721 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31741 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31742 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31743 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31745 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31748 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31749 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31795 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31810 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31814 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31820 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31826 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31873 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31889 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31891 | 5 | — | 0460-statistics-1.js |
| statNum | 31897 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31912 | 5 | — | 0460-statistics-1.js |
| statVal | 31921 | 4 | — | 0460-statistics-1.js |
| statPlain | 31933 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31944 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31956 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31968 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31981 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31988 | 4 | — | 0460-statistics-1.js |
| statMedian | 31998 | 1 | — | 0460-statistics-1.js |
| statSum | 32002 | 5 | — | 0460-statistics-1.js |
| statDevs | 32009 | 4 | — | 0460-statistics-1.js |
| statOne | 32014 | 17 | — | 0460-statistics-1.js |
| allSame | 32034 | 1 | — | 0460-statistics-1.js |
| statLine | 32037 | 17 | — | 0460-statistics-1.js |
| statR2 | 32057 | 9 | — | 0460-statistics-1.js |
| statModels | 32067 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32192 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32206 | 1 | — | 0460-statistics-1.js |
| notePut | 32207 | 1 | — | 0460-statistics-1.js |
| noteSum | 32208 | 1 | — | 0460-statistics-1.js |
| cellPut | 32211 | 1 | — | 0460-statistics-1.js |
| cellSum | 32212 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32213 | 21 | — | 0460-statistics-1.js |
| slipKey | 32262 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32264 | 155 | — | 0460-statistics-1.js |
| importDecode | 32436 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32454 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32475 | 7 | — | 0460-statistics-1.js |
| importParse | 32483 | 33 | — | 0460-statistics-1.js |
| importFailText | 32516 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32530 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32545 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32621 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32645 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32651 | 2 | — | 0460-statistics-1.js |
| noteWord | 32655 | 1 | — | 0460-statistics-1.js |
| noteUses | 32657 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32671 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33384 | 9 | — | 0470-statistics-2.js |
| DISTS | 33394 | 7 | — | 0470-statistics-2.js |
| distCheck | 33403 | 7 | — | 0470-statistics-2.js |
| distPdf | 33411 | 14 | — | 0470-statistics-2.js |
| distMoments | 33446 | 7 | — | 0470-statistics-2.js |
| distRange | 33453 | 8 | — | 0470-statistics-2.js |
| distExpr | 33467 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33482 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33502 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33545 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33573 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33589 | 8 | — | 0470-statistics-2.js |
| tickNum | 33597 | 1 | — | 0470-statistics-2.js |
| binStep | 33601 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33612 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33614 | 1 | — | 0470-statistics-2.js |
| statsNow | 33620 | 1 | — | 0470-statistics-2.js |
| statsWith | 33627 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33639 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33662 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33676 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34432 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34438 | 5 | — | 0470-statistics-2.js |
| unitKind | 34456 | 1 | — | 0470-statistics-2.js |
| convUnits | 34459 | 1 | — | 0470-statistics-2.js |
| unitShort | 34461 | 1 | — | 0470-statistics-2.js |
| unitName | 34463 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34465 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34466 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34468 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34470 | 4 | — | 0470-statistics-2.js |
| plainText | 34480 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34482 | 6 | — | 0470-statistics-2.js |
| currencySign | 34489 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34496 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34502 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34504 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34507 | 1 | — | 0470-statistics-2.js |
| unitParts | 34509 | 13 | — | 0470-statistics-2.js |
| unitWords | 34523 | 1 | — | 0470-statistics-2.js |
| unitFind | 34525 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34547 | 33 | — | 0470-statistics-2.js |
| openConverter | 34582 | 5 | — | 0470-statistics-2.js |
| convertPane | 34594 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34601 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35065 | 7 | — | 0480-tools-1.js |
| toolTexts | 35077 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35090 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35099 | 4 | — | 0480-tools-1.js |
| toolMoment | 35108 | 1 | — | 0480-tools-1.js |
| toolCopy | 35109 | 1 | — | 0480-tools-1.js |
| toolKeep | 35110 | 1 | — | 0480-tools-1.js |
| toolMemo | 35112 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35113 | 1 | — | 0480-tools-1.js |
| itApi | 35114 | 8 | — | 0480-tools-1.js |
| loadCAD | 35123 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35129 | 4 | — | 0480-tools-1.js |
| cadApi | 35133 | 12 | — | 0480-tools-1.js |
| openCAD | 35145 | 4 | — | 0480-tools-1.js |
| pickCad | 35151 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35176 | 8 | — | 0480-tools-1.js |
| cadArrived | 35184 | 26 | — | 0480-tools-1.js |
| loadAR | 35211 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35214 | 4 | — | 0480-tools-1.js |
| arApi | 35220 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35227 | 3 | — | 0480-tools-1.js |
| loadTech | 35233 | 4 | — | 0480-tools-1.js |
| jsonOf | 35237 | 1 | — | 0480-tools-1.js |
| techApi | 35238 | 23 | — | 0480-tools-1.js |
| openTech | 35261 | 3 | — | 0480-tools-1.js |
| openToolLine | 35265 | 1 | — | 0480-tools-1.js |
| itKindOf | 35270 | 17 | — | 0480-tools-1.js |
| itWork | 35287 | 4 | — | 0480-tools-1.js |
| itPreview | 35292 | 8 | — | 0480-tools-1.js |
| itCommit | 35301 | 13 | — | 0480-tools-1.js |
| updateItBand | 35317 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35333 | 3 | — | 0480-tools-1.js |
| useTool | 35336 | 12 | — | 0480-tools-1.js |
| toolRow | 35348 | 5 | — | 0480-tools-1.js |
| openTools | 35354 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35424 | 2 | — | 0480-tools-1.js |
| PV | 35427 | 23 | — | 0480-tools-1.js |
| PHYS | 35452 | 146 | — | 0480-tools-1.js |
| typedSig | 35600 | 8 | — | 0480-tools-1.js |
| sigRound | 35612 | 17 | — | 0480-tools-1.js |
| unitShow | 35630 | 1 | — | 0480-tools-1.js |
| supNum | 35631 | 1 | — | 0480-tools-1.js |
| unitDim | 35634 | 8 | — | 0480-tools-1.js |
| closedExpr | 35645 | 1 | — | 0480-tools-1.js |
| physValue | 35646 | 16 | — | 0480-tools-1.js |
| physParse | 35663 | 6 | — | 0480-tools-1.js |
| physAsk | 35682 | 1 | — | 0480-tools-1.js |
| physGate | 35684 | 25 | — | 0480-tools-1.js |
| physSolve | 35709 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35761 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35958 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35959 | 1 | — | 0480-tools-1.js |
| prRng | 35962 | 5 | — | 0480-tools-1.js |
| prGcd | 35967 | 1 | — | 0480-tools-1.js |
| prQ | 35968 | 1 | — | 0480-tools-1.js |
| prQtext | 35969 | 1 | — | 0480-tools-1.js |
| prPoly | 35972 | 9 | — | 0480-tools-1.js |
| prMake | 35982 | 75 | — | 0480-tools-1.js |
| prSteps | 36058 | 1 | — | 0480-tools-1.js |
| prAsk | 36059 | 6 | — | 0480-tools-1.js |
| prAnswer | 36066 | 8 | — | 0480-tools-1.js |
| prParts | 36075 | 7 | — | 0480-tools-1.js |
| prJudge | 36083 | 23 | — | 0480-tools-1.js |
| prHint | 36107 | 11 | — | 0480-tools-1.js |
| prRedo | 36118 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36119 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36120 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36124 | 2 | — | 0480-tools-1.js |
| prIsIT | 36126 | 1 | — | 0480-tools-1.js |
| prSub | 36127 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36128 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36129 | 76 | — | 0480-tools-1.js |
| prAskIT | 36205 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36231 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36243 | 18 | — | 0480-tools-1.js |
| prHintIT | 36262 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36290 | 32 | — | 0480-tools-1.js |
| itGoName | 36438 | 6 | — | 0490-tools-2.js |
| itGo | 36444 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36449 | 23 | — | 0490-tools-2.js |
| openITIndex | 36472 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36486 | 13 | — | 0490-tools-2.js |
| prPrint | 36499 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36509 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36619 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36703 | 1 | — | 0490-tools-2.js |
| cardOf | 36712 | 1 | — | 0490-tools-2.js |
| levelName | 36713 | 1 | — | 0490-tools-2.js |
| openLearn | 36714 | 31 | — | 0490-tools-2.js |
| cardGraph | 36746 | 37 | — | 0490-tools-2.js |
| cardExample | 36787 | 18 | — | 0490-tools-2.js |
| cardSection | 36805 | 1 | — | 0490-tools-2.js |
| symLearned | 36822 | 1 | — | 0490-tools-2.js |
| symDictInto | 36823 | 25 | — | 0490-tools-2.js |
| symExample | 36852 | 7 | — | 0490-tools-2.js |
| symSlider | 36860 | 28 | — | 0490-tools-2.js |
| openSymCard | 36889 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36916 | 33 | — | 0490-tools-2.js |
| openCard | 36950 | 35 | — | 0490-tools-2.js |
| autoArgs | 36986 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36987 | 27 | — | 0490-tools-2.js |
| keyWhere | 37018 | 8 | — | 0490-tools-2.js |
| howShown | 37026 | 1 | — | 0490-tools-2.js |
| howGo | 37027 | 1 | — | 0490-tools-2.js |
| howRow | 37028 | 9 | — | 0490-tools-2.js |
| cardForLine | 37038 | 24 | — | 0490-tools-2.js |
| cardKeys | 37063 | 1 | — | 0490-tools-2.js |
| cardHow | 37068 | 7 | — | 0490-tools-2.js |
| lsE | 37076 | 1 | — | 0490-tools-2.js |
| lsS | 37077 | 1 | — | 0490-tools-2.js |
| ownText | 37079 | 1 | — | 0490-tools-2.js |
| lessonFill | 37090 | 10 | — | 0490-tools-2.js |
| prHow | 37102 | 1 | — | 0490-tools-2.js |
| unitSheet | 37105 | 10 | — | 0490-tools-2.js |
| newestLine | 37118 | 1 | — | 0490-tools-2.js |
| openToolId | 37119 | 1 | — | 0490-tools-2.js |
| open3dTry | 37121 | 7 | — | 0490-tools-2.js |
| needLine | 37128 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37129 | 36 | — | 0490-tools-2.js |
| openAppCard | 37165 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37184 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37189 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37197 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37207 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37241 | 8 | — | 0500-lists.js |
| openLists | 37249 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37273 | 2 | — | 0510-result-actions.js |
| copyActs | 37275 | 1 | — | 0510-result-actions.js |
| valueSheet | 37276 | 6 | — | 0510-result-actions.js |
| resultSheet | 37290 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37303 | 7 | — | 0510-result-actions.js |
| keepResult | 37318 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37328 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37509 | 24 | — | 0520-settings.js |
| openSettings | 37533 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37742 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37784 | 1 | — | 0520-settings.js |
| updateChips | 37785 | 12 | — | 0520-settings.js |
| fitBar | 37805 | 6 | — | 0520-settings.js |
| fitEntry | 37830 | 33 | — | 0520-settings.js |
| fieldInSight | 37865 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37875 | 10 | — | 0520-settings.js |
| precisionOther | 37886 | 6 | — | 0520-settings.js |
| cycle | 37892 | 7 | — | 0520-settings.js |
| quickNow | 37903 | 1 | — | 0520-settings.js |
| quickSheet | 37904 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37926 | 6 | — | 0520-settings.js |
| saveSettings | 37937 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37955 | 5 | — | 0530-about.js |
| shareApp | 37961 | 6 | — | 0530-about.js |
| sendFeedback | 37969 | 9 | — | 0530-about.js |
| openAbout | 37978 | 53 | — | 0530-about.js |
| loadLicenses | 38032 | 10 | — | 0530-about.js |
| openLicenses | 38042 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38071 | 1 | — | 0540-pro.js |
| proPrompt | 38077 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38114 | 5 | — | 0540-pro.js |
| openTerms | 38122 | 1 | — | 0540-pro.js |
| cautionLine | 38128 | 4 | — | 0540-pro.js |
| joinSentences | 38133 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38138 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38150 | 1 | — | 0540-pro.js |
| PRO_LINE | 38152 | 24 | — | 0540-pro.js |
| PRO_INFO | 38177 | 32 | — | 0540-pro.js |
| proFeatures | 38213 | 7 | — | 0540-pro.js |
| proIco | 38243 | 6 | — | 0540-pro.js |
| freeFeatures | 38250 | 6 | — | 0540-pro.js |
| openPro | 38256 | 7 | — | 0540-pro.js |
| proStrip | 38267 | 18 | — | 0540-pro.js |
| fillPro | 38285 | 78 | — | 0540-pro.js |
| buyPro | 38363 | 4 | — | 0540-pro.js |
| restorePro | 38367 | 5 | — | 0540-pro.js |
| proChanged | 38373 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38389 | 30 | — | 0550-export.js |
| plainNumber | 38424 | 4 | — | 0550-export.js |
| clearHistImport | 38436 | 4 | histImport | 0550-export.js |
| importHistory | 38440 | 6 | histImport | 0550-export.js |
| csvContext | 38461 | 6 | — | 0550-export.js |
| readContext | 38467 | 13 | — | 0550-export.js |
| mapSnapshot | 38480 | 1 | — | 0550-export.js |
| fitFormOk | 38485 | 1 | — | 0550-export.js |
| histArith | 38486 | 1 | — | 0550-export.js |
| histValueOk | 38487 | 1 | — | 0550-export.js |
| saysExact | 38490 | 1 | — | 0550-export.js |
| keptValueOk | 38491 | 1 | — | 0550-export.js |
| histDec | 38499 | 1 | — | 0550-export.js |
| histValueCell | 38518 | 1 | — | 0550-export.js |
| histSolFits | 38521 | 9 | — | 0550-export.js |
| histValueFits | 38533 | 21 | — | 0550-export.js |
| histToolFromFile | 38558 | 15 | — | 0550-export.js |
| exprForm | 38577 | 1 | — | 0550-export.js |
| histKeyExpr | 38578 | 1 | — | 0550-export.js |
| histFromComma | 38580 | 7 | — | 0550-export.js |
| histFromFile | 38591 | 6 | — | 0550-export.js |
| histExprFromFile | 38600 | 4 | — | 0550-export.js |
| histMinute | 38606 | 1 | — | 0550-export.js |
| histFileSame | 38619 | 23 | — | 0550-export.js |
| histAnswerKey | 38645 | 6 | — | 0550-export.js |
| histSameLine | 38654 | 2 | — | 0550-export.js |
| renumberRead | 38660 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38675 | 6 | — | 0550-export.js |
| parseHistoryFile | 38682 | 102 | — | 0550-export.js |
| histCsvKey | 38810 | 1 | — | 0550-export.js |
| readHistoryFile | 38819 | 85 | histPinned | 0550-export.js |
| historyFileText | 38908 | 1 | — | 0550-export.js |
| exportHistory | 38911 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38935 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38940 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38948 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38958 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38964 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38973 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38991 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 39021 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39044 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39056 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39067 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39108 | 7 | — | 0570-back-pause.js |
| resetKeys | 39119 | 5 | — | 0570-back-pause.js |
| resetSheet | 39124 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39149 | 12 | — | 0570-back-pause.js |
| undoReady | 39163 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39167 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39169 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39172 | 7 | — | 0570-back-pause.js |
| resetAll | 39179 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39209 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39218 | 23 | — | 0570-back-pause.js |
| defsOf | 39241 | 1 | — | 0570-back-pause.js |
| namesGone | 39243 | 10 | — | 0570-back-pause.js |
| putBackLater | 39256 | 7 | — | 0570-back-pause.js |
| lostSheet | 39265 | 10 | — | 0570-back-pause.js |
| resetUndo | 39275 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39336 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39345 | 4 | — | 0570-back-pause.js |
| plainObj | 39349 | 1 | — | 0570-back-pause.js |
| keptInner | 39351 | 1 | — | 0570-back-pause.js |
| nameOk | 39353 | 1 | — | 0570-back-pause.js |
| textOk | 39354 | 1 | — | 0570-back-pause.js |
| defVarOk | 39355 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39356 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39359 | 2 | — | 0570-back-pause.js |
| backupValue | 39362 | 57 | — | 0570-back-pause.js |
| backupCheck | 39422 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39471 | 4 | — | 0570-back-pause.js |
| utf8Size | 39496 | 10 | — | 0570-back-pause.js |
| megabytes | 39506 | 1 | — | 0570-back-pause.js |
| groupedInt | 39507 | 1 | — | 0570-back-pause.js |
| backupOver | 39509 | 35 | — | 0570-back-pause.js |
| backupData | 39545 | 24 | — | 0570-back-pause.js |
| backupExport | 39569 | 31 | — | 0570-back-pause.js |
| backupSaved | 39601 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39615 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39633 | 13 | — | 0570-back-pause.js |
| backupArrived | 39647 | 7 | — | 0570-back-pause.js |
| backupSheet | 39655 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39685 | 1 | — | 0570-back-pause.js |
| defineEach | 39687 | 13 | — | 0570-back-pause.js |
| backupApply | 39700 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39751 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39752 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39785 | 3 | — | 0580-boot.js |
| activeSkin | 39788 | 1 | — | 0580-boot.js |
| skinFace | 39790 | 6 | — | 0580-boot.js |
| openSettingAt | 39797 | 8 | — | 0580-boot.js |
| openThemes | 39806 | 5 | — | 0580-boot.js |
| closeSkinTip | 39816 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39817 | 21 | skinTip | 0580-boot.js |
| tellBars | 39841 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39851 | 7 | — | 0580-boot.js |
| addKeyHint | 39859 | 4 | — | 0580-boot.js |
| syncKeyHints | 39863 | 6 | — | 0580-boot.js |
| fitKeyHints | 39871 | 13 | — | 0580-boot.js |
| applyTheme | 39885 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39916 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39941 | 18 | — | 0580-boot.js |
| chooseLanguage | 39962 | 5 | — | 0580-boot.js |
| langAutoLabel | 39968 | 5 | — | 0580-boot.js |
| langAutoNote | 39973 | 1 | — | 0580-boot.js |
| setLanguage | 39974 | 27 | — | 0580-boot.js |
| laterScript | 40030 | 23 | — | 0580-boot.js |
| holdTaps | 40055 | 18 | — | 0580-boot.js |
| readKatex | 40074 | 19 | — | 0580-boot.js |
| wordsMoved | 40097 | 7 | — | 0580-boot.js |
| afterStart | 40104 | 1 | — | 0580-boot.js |
| boot | 40105 | 38 | — | 0580-boot.js |
| startEngine | 40145 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40147 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40194 | 7 | — | 0580-boot.js |
