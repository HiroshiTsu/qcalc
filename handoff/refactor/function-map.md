# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,622、ページの関数の一番上の関数 1,816、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24976 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33157 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32175 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26396 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5913 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34080 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24720 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27851 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29978 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15046 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36949 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18428 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27066 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23805 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9900 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21111 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35231 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22798 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21883 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18651 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12424 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23597 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31768 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28280 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19215 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34926 | 146 | tools | 0480-tools-1.js |
| revShells | 17907 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18171 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5209 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15750 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12594 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11642 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28461 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9008 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28574 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32047 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 61 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13786 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39149 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5835 | 4 | 2 | commit, commitWork |
| stopping | 5835 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39214 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3701 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5835 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13107 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13786 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37843 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38457 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3701 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29394 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37355 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3701 | 2 | 1 | exprChanged |
| busyTimer | 5835 | 2 | 1 | commitWork |
| flashTimer | 6206 | 2 | 1 | flashRecorded |
| iRad | 16161 | 2 | 1 | computeCurveSolid |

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
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1084 | 14 | — | 0050-number-format.js |
| isDigit | 1098 | 1 | — | 0050-number-format.js |
| dotInComma | 1100 | 1 | — | 0050-number-format.js |
| ungroupDots | 1106 | 5 | — | 0050-number-format.js |
| unApart | 1114 | 1 | — | 0050-number-format.js |
| toInternal | 1115 | 12 | — | 0050-number-format.js |
| basedPoint | 1128 | 1 | — | 0050-number-format.js |
| toDisplay | 1133 | 1 | — | 0050-number-format.js |
| answerDisplay | 1135 | 1 | — | 0050-number-format.js |
| withSigns | 1136 | 7 | — | 0050-number-format.js |
| displayed | 1143 | 8 | — | 0050-number-format.js |
| mathSource | 1168 | 13 | — | 0050-number-format.js |
| commaMath | 1182 | 17 | — | 0050-number-format.js |
| decSign | 1200 | 1 | — | 0050-number-format.js |
| digitSpaces | 1212 | 27 | — | 0050-number-format.js |
| groupedRun | 1242 | 11 | — | 0050-number-format.js |
| barsProblem | 1256 | 5 | — | 0050-number-format.js |
| formatProblem | 1262 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1312 | 8 | — | 0060-pro.js |
| proOffered | 1320 | 1 | — | 0060-pro.js |
| hasPro | 1321 | 1 | — | 0060-pro.js |
| proGate | 1392 | 6 | — | 0060-pro.js |
| maxPrecision | 1398 | 1 | — | 0060-pro.js |
| try3dLeft | 1408 | 4 | — | 0060-pro.js |
| can3d | 1412 | 1 | — | 0060-pro.js |
| may3d | 1414 | 1 | — | 0060-pro.js |
| open3dOk | 1416 | 6 | — | 0060-pro.js |
| startTry3d | 1422 | 6 | — | 0060-pro.js |
| endTry3d | 1429 | 7 | — | 0060-pro.js |
| showTry3d | 1436 | 1 | — | 0060-pro.js |
| trycadLeft | 1441 | 1 | — | 0060-pro.js |
| trycadMark | 1445 | 1 | — | 0060-pro.js |
| trycadWasOn | 1446 | 1 | — | 0060-pro.js |
| cadOk | 1447 | 12 | — | 0060-pro.js |
| endTrycad | 1459 | 6 | — | 0060-pro.js |
| left3d | 1467 | 6 | — | 0060-pro.js |
| reviewApi | 1497 | 4 | — | 0060-pro.js |
| reviewRec | 1501 | 1 | — | 0060-pro.js |
| installTime | 1509 | 6 | — | 0060-pro.js |
| reviewWhy | 1516 | 22 | — | 0060-pro.js |
| reviewMoment | 1539 | 6 | — | 0060-pro.js |
| askReview | 1545 | 6 | — | 0060-pro.js |
| reviewNote | 1551 | 1 | — | 0060-pro.js |
| noteUse | 1557 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1562 | 9 | — | 0060-pro.js |
| reviewDone | 1572 | 7 | — | 0060-pro.js |
| decimalsOnly | 1586 | 1 | — | 0060-pro.js |
| withFraction | 1588 | 1 | — | 0060-pro.js |
| optsFor | 1589 | 4 | — | 0060-pro.js |
| addNotes | 1596 | 4 | — | 0060-pro.js |
| exactBeside | 1603 | 4 | — | 0060-pro.js |
| plainerForms | 1607 | 19 | — | 0060-pro.js |
| engineOpts | 1626 | 7 | — | 0060-pro.js |
| timeLimit | 1658 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1676 | 14 | — | 0070-history.js |
| histLineCheck | 1718 | 16 | — | 0070-history.js |
| validAnsNo | 1734 | 1 | — | 0070-history.js |
| histNoOf | 1752 | 1 | — | 0070-history.js |
| numberLines | 1755 | 6 | histNo | 0070-history.js |
| ansSkip | 1770 | 1 | — | 0070-history.js |
| setAnsNos | 1779 | 4 | ansNos | 0070-history.js |
| ansOf | 1785 | 13 | — | 0070-history.js |
| ansFollowHistory | 1800 | 9 | — | 0070-history.js |
| ansOfNow | 1810 | 7 | — | 0070-history.js |
| keepAsAns | 1819 | 15 | — | 0070-history.js |
| ansAgain | 1834 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1857 | 6 | — | 0070-history.js |
| ansNowAt | 1864 | 6 | — | 0070-history.js |
| toAsk | 1885 | 1 | — | 0070-history.js |
| askUses | 1886 | 16 | — | 0070-history.js |
| saveHistoryNow | 1903 | 1 | — | 0070-history.js |
| trimHistory | 1906 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1966 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1972 | 1 | — | 0080-elements-1.js |
| histUser | 1973 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1974 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2000 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2015 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2026 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2048 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2054 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2073 | 1 | — | 0080-elements-1.js |
| pinchApply | 2076 | 9 | — | 0080-elements-1.js |
| freezeLong | 2089 | 9 | — | 0080-elements-1.js |
| thawLong | 2098 | 1 | — | 0080-elements-1.js |
| bindPinch | 2099 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2209 | 1 | — | 0080-elements-1.js |
| makeKey | 2248 | 46 | — | 0080-elements-1.js |
| bindPress | 2297 | 25 | — | 0080-elements-1.js |
| openVarPop | 2325 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2337 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2343 | 1 | — | 0080-elements-1.js |
| symPage | 2347 | 23 | — | 0080-elements-1.js |
| symFields | 2371 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2388 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2434 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2457 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2458 | 12 | — | 0080-elements-1.js |
| foldKeys | 2477 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2493 | 35 | — | 0080-elements-1.js |
| setPage | 2528 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2541 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2554 | 9 | — | 0080-elements-1.js |
| progOn | 2574 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2575 | 4 | — | 0080-elements-1.js |
| progType | 2580 | 7 | — | 0080-elements-1.js |
| progInt | 2588 | 5 | — | 0080-elements-1.js |
| progParts | 2593 | 11 | — | 0080-elements-1.js |
| progBand | 2605 | 10 | progEl | 0080-elements-1.js |
| progSave | 2615 | 1 | — | 0080-elements-1.js |
| rpnClean | 2631 | 10 | — | 0080-elements-1.js |
| rpnItem | 2642 | 8 | — | 0080-elements-1.js |
| rpnLine | 2651 | 1 | — | 0080-elements-1.js |
| rpnFill | 2653 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2660 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2667 | 1 | — | 0080-elements-1.js |
| rpnSave | 2669 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2670 | 1 | — | 0080-elements-1.js |
| rpnKey | 2674 | 7 | — | 0080-elements-1.js |
| rpnArg | 2684 | 14 | — | 0080-elements-1.js |
| rpnWork | 2701 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2711 | 1 | — | 0080-elements-1.js |
| rpnTake | 2712 | 16 | — | 0080-elements-1.js |
| rpnOp | 2728 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2753 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2764 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2775 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2781 | 7 | — | 0080-elements-1.js |
| rpnShown | 2792 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2805 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2834 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2837 | 6 | — | 0080-elements-1.js |
| progRefresh | 2844 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2849 | 37 | — | 0080-elements-1.js |
| offerUndo | 2895 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2900 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2918 | 6 | — | 0080-elements-1.js |
| nfOpts | 2928 | 1 | — | 0080-elements-1.js |
| tgt | 2932 | 1 | — | 0080-elements-1.js |
| boxed | 2932 | 1 | — | 0080-elements-1.js |
| targetChanged | 2935 | 1 | — | 0080-elements-1.js |
| boxSelected | 2937 | 1 | — | 0080-elements-1.js |
| stepOver | 2939 | 1 | — | 0080-elements-1.js |
| insert | 2940 | 34 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3028 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3059 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3061 | 1 | — | 0080-elements-1.js |
| mlFromField | 3065 | 22 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 14 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3226 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3345 | 14 | — | 0080-elements-1.js |
| autosize | 3359 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3381 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3388 | 15 | — | 0080-elements-1.js |
| revealX | 3403 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3426 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 4 | — | 0086-key-modes.js |
| kmSync | 3548 | 23 | — | 0086-key-modes.js |
| kmLeave | 3572 | 1 | — | 0086-key-modes.js |
| focusExpr | 3573 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3587 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 47 | — | 0090-elements-2.js |
| stopped | 3670 | 1 | — | 0090-elements-2.js |
| partOnly | 3672 | 14 | — | 0090-elements-2.js |
| leftOver | 3687 | 4 | — | 0090-elements-2.js |
| normalizeField | 3691 | 7 | — | 0090-elements-2.js |
| draftNow | 3703 | 1 | — | 0090-elements-2.js |
| noteField | 3708 | 9 | — | 0090-elements-2.js |
| stepField | 3717 | 13 | — | 0090-elements-2.js |
| syncTyping | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3770 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3793 | 1 | — | 0090-elements-2.js |
| asRead | 3794 | 1 | — | 0090-elements-2.js |
| treeProblem | 3802 | 28 | — | 0090-elements-2.js |
| isOpen | 3831 | 1 | — | 0090-elements-2.js |
| updateMathView | 3835 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3868 | 9 | — | 0090-elements-2.js |
| mathMarks | 3880 | 9 | — | 0090-elements-2.js |
| naturalSource | 3895 | 8 | — | 0090-elements-2.js |
| revealAt | 3903 | 10 | — | 0090-elements-2.js |
| revealIn | 3914 | 5 | — | 0090-elements-2.js |
| inputNotes | 3965 | 72 | — | 0090-elements-2.js |
| withNotes | 4039 | 10 | — | 0090-elements-2.js |
| previewFor | 4051 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4076 | 9 | — | 0090-elements-2.js |
| previewRefs | 4088 | 9 | — | 0090-elements-2.js |
| stopPreview | 4099 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4100 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4139 | 17 | — | 0090-elements-2.js |
| resultOf | 4158 | 1 | — | 0090-elements-2.js |
| shownText | 4159 | 6 | — | 0090-elements-2.js |
| displayResult | 4165 | 7 | — | 0090-elements-2.js |
| typedAgain | 4176 | 5 | — | 0090-elements-2.js |
| copyResultText | 4181 | 5 | — | 0090-elements-2.js |
| latexOf | 4189 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4223 | 20 | — | 0090-elements-2.js |
| ungroupText | 4245 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4251 | 4 | — | 0090-elements-2.js |
| resultText | 4255 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4266 | 40 | — | 0090-elements-2.js |
| supText | 4319 | 1 | — | 0090-elements-2.js |
| topApprox | 4321 | 13 | — | 0090-elements-2.js |
| answerWords | 4337 | 6 | — | 0090-elements-2.js |
| resultLines | 4344 | 7 | — | 0090-elements-2.js |
| hasUnits | 4352 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4360 | 7 | — | 0090-elements-2.js |
| numberNodes | 4370 | 41 | — | 0090-elements-2.js |
| plainInto | 4412 | 14 | — | 0090-elements-2.js |
| groupText | 4432 | 14 | — | 0090-elements-2.js |
| mathWords | 4450 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4514 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4545 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4582 | 7 | — | 0090-elements-2.js |
| showResult | 4589 | 20 | — | 0090-elements-2.js |
| showReply | 4609 | 1 | — | 0090-elements-2.js |
| fitLines | 4612 | 34 | — | 0090-elements-2.js |
| isMathWord | 4649 | 1 | — | 0090-elements-2.js |
| mathResult | 4652 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4866 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4867 | 6 | — | 0090-elements-2.js |
| argName | 4953 | 8 | — | 0090-elements-2.js |
| argNames | 4961 | 1 | — | 0090-elements-2.js |
| kindText | 4962 | 7 | — | 0090-elements-2.js |
| localMessage | 4971 | 16 | — | 0090-elements-2.js |
| sayable | 4995 | 1 | — | 0090-elements-2.js |
| POLE | 4996 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4997 | 1 | — | 0090-elements-2.js |
| typedCall | 4999 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5003 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5014 | 1 | — | 0100-giac-1.js |
| casKind | 5018 | 4 | — | 0100-giac-1.js |
| lateReply | 5022 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5024 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5037 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5038 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5048 | 7 | — | 0100-giac-1.js |
| casHint | 5056 | 13 | — | 0100-giac-1.js |
| casLoad | 5072 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5076 | 9 | — | 0100-giac-1.js |
| casFailText | 5087 | 1 | — | 0100-giac-1.js |
| casPlain | 5094 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5095 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5100 | 6 | — | 0100-giac-1.js |
| casChecks | 5109 | 1 | — | 0100-giac-1.js |
| casSame | 5110 | 1 | — | 0100-giac-1.js |
| casClose | 5110 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5111 | 1 | — | 0100-giac-1.js |
| casCheck | 5111 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5118 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5148 | 21 | — | 0100-giac-1.js |
| casAngled | 5174 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5180 | 16 | — | 0100-giac-1.js |
| casSigned | 5199 | 9 | — | 0100-giac-1.js |
| casTry | 5209 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5357 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5380 | 65 | — | 0100-giac-1.js |
| whyNone | 5446 | 6 | — | 0100-giac-1.js |
| topArgs | 5453 | 10 | — | 0100-giac-1.js |
| orderNote | 5465 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5468 | 1 | — | 0100-giac-1.js |
| engineForm | 5469 | 1 | — | 0100-giac-1.js |
| exactAgain | 5480 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5491 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5529 | 15 | — | 0100-giac-1.js |
| quantityName | 5544 | 1 | — | 0100-giac-1.js |
| dimText | 5546 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5558 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5568 | 11 | — | 0100-giac-1.js |
| targetOf | 5580 | 19 | — | 0100-giac-1.js |
| dimSum | 5600 | 1 | — | 0100-giac-1.js |
| powersOf | 5601 | 1 | — | 0100-giac-1.js |
| sourceOf | 5603 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5622 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5623 | 1 | — | 0100-giac-1.js |
| otherKind | 5624 | 1 | — | 0100-giac-1.js |
| nearKind | 5627 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5685 | 25 | — | 0100-giac-1.js |
| showPreview | 5718 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5730 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5731 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5732 | 39 | — | 0100-giac-1.js |
| inchHint | 5774 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5788 | 1 | — | 0100-giac-1.js |
| symbolNote | 5791 | 21 | — | 0100-giac-1.js |
| inNote | 5813 | 4 | — | 0100-giac-1.js |
| inchNote | 5817 | 10 | — | 0100-giac-1.js |
| cutMessage | 5828 | 6 | — | 0100-giac-1.js |
| STARTING | 5835 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5850 | 1 | — | 0100-giac-1.js |
| fieldStep | 5851 | 1 | — | 0100-giac-1.js |
| later | 5852 | 1 | — | 0100-giac-1.js |
| waits | 5853 | 1 | — | 0100-giac-1.js |
| commit | 5874 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5893 | 5 | — | 0100-giac-1.js |
| unanswered | 5900 | 7 | — | 0100-giac-1.js |
| exactCame | 5910 | 3 | — | 0100-giac-1.js |
| commitWork | 5913 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6198 | 1 | — | 0100-giac-1.js |
| keptStale | 6199 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6203 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6207 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6218 | 11 | — | 0100-giac-1.js |
| keepLine | 6229 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6270 | 20 | — | 0100-giac-1.js |
| releaseKept | 6292 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6324 | 1 | — | 0100-giac-1.js |
| keptCut | 6331 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6382 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6407 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6440 | 16 | — | 0100-giac-1.js |
| definitionKept | 6458 | 23 | — | 0100-giac-1.js |
| definitionMade | 6481 | 11 | — | 0100-giac-1.js |
| setInput | 6492 | 12 | — | 0100-giac-1.js |
| hasAns | 6510 | 1 | — | 0110-giac-2.js |
| ansResolved | 6511 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6532 | 7 | — | 0110-giac-2.js |
| announce | 6564 | 7 | — | 0110-giac-2.js |
| formBoxes | 6597 | 1 | — | 0110-giac-2.js |
| cfRow | 6599 | 1 | — | 0110-giac-2.js |
| cfCol | 6600 | 1 | — | 0110-giac-2.js |
| cfOp | 6601 | 1 | — | 0110-giac-2.js |
| cfBig | 6602 | 1 | — | 0110-giac-2.js |
| cfT | 6603 | 1 | — | 0110-giac-2.js |
| cfLbl | 6604 | 1 | — | 0110-giac-2.js |
| textWidth | 6704 | 1 | — | 0110-giac-2.js |
| cfTeX | 6706 | 1 | — | 0110-giac-2.js |
| renderTeX | 6707 | 4 | — | 0110-giac-2.js |
| scanBox | 6715 | 11 | — | 0110-giac-2.js |
| boxText | 6727 | 5 | — | 0110-giac-2.js |
| asUnknown | 6735 | 5 | — | 0110-giac-2.js |
| formUnknown | 6743 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6745 | 9 | — | 0110-giac-2.js |
| formVar | 6755 | 5 | — | 0110-giac-2.js |
| formValue | 6760 | 10 | — | 0110-giac-2.js |
| eqNames | 6771 | 4 | — | 0110-giac-2.js |
| countEq | 6775 | 1 | — | 0110-giac-2.js |
| formProblems | 6777 | 36 | — | 0110-giac-2.js |
| formMissing | 6814 | 9 | — | 0110-giac-2.js |
| openForm | 6824 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6947 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7009 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7033 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7083 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7087 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7122 | 7 | — | 0110-giac-2.js |
| showCellPos | 7129 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7134 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7163 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7173 | 1 | — | 0110-giac-2.js |
| buildEquations | 7174 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7208 | 2 | — | 0110-giac-2.js |
| removeEquation | 7210 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7221 | 6 | — | 0110-giac-2.js |
| eqSide | 7228 | 5 | — | 0110-giac-2.js |
| solveExpr | 7233 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7247 | 4 | — | 0110-giac-2.js |
| closeForm | 7251 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7263 | 4 | — | 0110-giac-2.js |
| focusBox | 7270 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7279 | 11 | — | 0110-giac-2.js |
| formEnter | 7293 | 17 | — | 0110-giac-2.js |
| formChanged | 7310 | 68 | — | 0110-giac-2.js |
| revealResult | 7382 | 14 | — | 0110-giac-2.js |
| formInsert | 7397 | 17 | — | 0110-giac-2.js |
| formCalculate | 7414 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7447 | 8 | — | 0110-giac-2.js |
| formRestore | 7455 | 8 | — | 0110-giac-2.js |
| formRemember | 7464 | 19 | — | 0110-giac-2.js |
| keepDraft | 7486 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7491 | 5 | — | 0110-giac-2.js |
| formStep | 7497 | 14 | — | 0110-giac-2.js |
| formClear | 7511 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7522 | 23 | — | 0110-giac-2.js |
| matrixCells | 7546 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7556 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7569 | 8 | — | 0110-giac-2.js |
| tableIn | 7586 | 18 | — | 0110-giac-2.js |
| splitRow | 7604 | 1 | — | 0110-giac-2.js |
| pasteValue | 7620 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7628 | 10 | — | 0110-giac-2.js |
| pastedValues | 7639 | 7 | — | 0110-giac-2.js |
| pastedCells | 7647 | 8 | — | 0110-giac-2.js |
| pasteText | 7657 | 6 | — | 0110-giac-2.js |
| clipApi | 7666 | 1 | — | 0110-giac-2.js |
| clipShow | 7669 | 4 | — | 0110-giac-2.js |
| clipLook | 7673 | 8 | — | 0110-giac-2.js |
| clipPaste | 7681 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7694 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7763 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7772 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7801 | 27 | — | 0110-giac-2.js |
| parseBlock | 7829 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7843 | 21 | — | 0110-giac-2.js |
| formPaste | 7864 | 28 | — | 0110-giac-2.js |
| splitTop | 7894 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7905 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7948 | 9 | — | 0110-giac-2.js |
| hasX | 7963 | 1 | — | 0110-giac-2.js |
| r6 | 7964 | 1 | — | 0110-giac-2.js |
| eqVars | 7965 | 4 | — | 0110-giac-2.js |
| formGraphable | 7969 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7989 | 12 | — | 0110-giac-2.js |
| around | 8001 | 1 | — | 0110-giac-2.js |
| pairText | 8003 | 1 | — | 0110-giac-2.js |
| formGraph | 8004 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8088 | 11 | — | 0120-giac-3.js |
| plotSystem | 8100 | 15 | — | 0120-giac-3.js |
| matrixRows | 8126 | 15 | — | 0120-giac-3.js |
| graphRoute | 8141 | 39 | — | 0120-giac-3.js |
| graphOf | 8180 | 23 | — | 0120-giac-3.js |
| graphLabel | 8204 | 2 | — | 0120-giac-3.js |
| plottable | 8211 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8220 | 1 | — | 0120-giac-3.js |
| beforeClose | 8222 | 4 | — | 0120-giac-3.js |
| selectBox | 8228 | 17 | — | 0120-giac-3.js |
| firstPart | 8247 | 1 | — | 0120-giac-3.js |
| referenceParts | 8261 | 1 | — | 0120-giac-3.js |
| referenceText | 8262 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8263 | 1 | — | 0120-giac-3.js |
| lineRefs | 8265 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8266 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8293 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8315 | 1 | — | 0120-giac-3.js |
| asValue | 8318 | 1 | — | 0120-giac-3.js |
| refsPut | 8320 | 23 | — | 0120-giac-3.js |
| putAns | 8349 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8360 | 1 | — | 0120-giac-3.js |
| isOwnName | 8371 | 1 | — | 0120-giac-3.js |
| ansApart | 8372 | 1 | — | 0120-giac-3.js |
| ansFixed | 8373 | 12 | — | 0120-giac-3.js |
| ansNot | 8385 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8399 | 1 | — | 0120-giac-3.js |
| hasConstant | 8432 | 4 | — | 0120-giac-3.js |
| rowValue | 8437 | 9 | — | 0120-giac-3.js |
| wrapValue | 8451 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8454 | 7 | — | 0120-giac-3.js |
| roundHowText | 8462 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8468 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8474 | 1 | — | 0120-giac-3.js |
| sureZeros | 8479 | 6 | — | 0120-giac-3.js |
| endsOf | 8486 | 4 | — | 0120-giac-3.js |
| farFrom | 8491 | 8 | — | 0120-giac-3.js |
| halfUlp | 8500 | 1 | — | 0120-giac-3.js |
| keptValue | 8508 | 11 | — | 0120-giac-3.js |
| applyUnc | 8521 | 1 | — | 0120-giac-3.js |
| settlePM | 8526 | 1 | — | 0120-giac-3.js |
| settleUnc | 8531 | 24 | — | 0120-giac-3.js |
| pmRight | 8572 | 1 | — | 0120-giac-3.js |
| lossKind | 8573 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8588 | 1 | — | 0120-giac-3.js |
| lossFound | 8592 | 18 | — | 0120-giac-3.js |
| settleLoss | 8612 | 35 | — | 0120-giac-3.js |
| lossPreview | 8649 | 6 | — | 0120-giac-3.js |
| decParts | 8657 | 1 | — | 0120-giac-3.js |
| sigDigits | 8659 | 1 | — | 0120-giac-3.js |
| roundSig | 8661 | 1 | — | 0120-giac-3.js |
| decAgree | 8663 | 1 | — | 0120-giac-3.js |
| curPrecision | 8665 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8669 | 1 | — | 0120-giac-3.js |
| ansBack | 8685 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8703 | 1 | — | 0120-giac-3.js |
| bigGet | 8709 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8712 | 1 | — | 0120-giac-3.js |
| bigTried | 8713 | 1 | — | 0120-giac-3.js |
| hpGet | 8714 | 1 | — | 0120-giac-3.js |
| selUnc | 8718 | 5 | — | 0120-giac-3.js |
| lineUsable | 8724 | 1 | — | 0120-giac-3.js |
| refApprox | 8726 | 7 | — | 0120-giac-3.js |
| refineRefs | 8737 | 36 | — | 0120-giac-3.js |
| askExact | 8783 | 8 | — | 0120-giac-3.js |
| askValue | 8791 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8807 | 23 | — | 0120-giac-3.js |
| knowSure | 8832 | 26 | — | 0120-giac-3.js |
| sureRefs | 8859 | 6 | — | 0120-giac-3.js |
| lineAgain | 8870 | 1 | — | 0120-giac-3.js |
| ungrouped | 8871 | 1 | — | 0120-giac-3.js |
| bigExact | 8872 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8913 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8925 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8931 | 4 | — | 0120-giac-3.js |
| insertResult | 8936 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8975 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8984 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8986 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8992 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8993 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9001 | 1 | — | 0120-giac-3.js |
| renderHistory | 9009 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9048 | 6 | — | 0120-giac-3.js |
| drawOlder | 9054 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9072 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9076 | 12 | — | 0120-giac-3.js |
| historyItem | 9089 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9152 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9178 | 16 | — | 0120-giac-3.js |
| oneItems | 9201 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9202 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9203 | 11 | — | 0120-giac-3.js |
| oneLines | 9214 | 14 | — | 0120-giac-3.js |
| edgeFade | 9230 | 6 | — | 0120-giac-3.js |
| fadeSel | 9240 | 1 | — | 0120-giac-3.js |
| fadesIn | 9241 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9254 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9267 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9298 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9350 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9351 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9359 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9394 | 1 | — | 0120-giac-3.js |
| historyMenu | 9395 | 93 | — | 0120-giac-3.js |
| functionOfX | 9490 | 8 | — | 0120-giac-3.js |
| outerParens | 9499 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9514 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9573 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9583 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9595 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9610 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9615 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9628 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9630 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9643 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9646 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9667 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9674 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9681 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9711 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9712 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9716 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9734 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9852 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9900 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10091 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10153 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10188 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10209 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11323 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11337 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11340 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11347 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11364 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11368 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11369 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11381 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11391 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11453 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11493 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11626 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11668 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11675 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11676 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11688 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11689 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11690 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11691 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11697 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11723 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11737 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11744 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11760 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11829 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11871 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11880 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11889 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11898 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11908 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11924 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11932 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11938 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11954 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11959 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11971 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11972 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11974 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11977 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11983 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11996 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11997 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11999 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12006 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12027 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12038 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12049 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12070 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12080 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12090 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12097 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12105 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12106 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12155 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12159 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12169 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12218 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12236 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12237 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12238 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12239 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12242 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12247 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12254 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12257 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12270 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12272 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12283 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12291 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12319 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12321 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12335 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12351 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12385 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12399 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12406 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12407 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12419 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12424 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12586 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12596 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12614 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12623 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12644 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12650 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12671 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12677 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12687 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12702 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12735 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12740 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12779 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12809 | 4 | — | 0150-a-line-of-the.js |
| layers | 12813 | 17 | — | 0150-a-line-of-the.js |
| panel | 12832 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12877 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12952 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12983 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13000 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13051 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13081 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13108 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13113 | 14 | — | 0160-examples.js |
| runStarter | 13127 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13137 | 1 | — | 0160-examples.js |
| useExample | 13279 | 4 | — | 0160-examples.js |
| openExamples | 13283 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13319 | 8 | — | 0170-catalogs.js |
| readCatalog | 13334 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13400 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13408 | 7 | — | 0170-catalogs.js |
| catName | 13456 | 1 | — | 0170-catalogs.js |
| openCatalog | 13626 | 67 | — | 0170-catalogs.js |
| localName | 13698 | 8 | — | 0170-catalogs.js |
| catalogRow | 13706 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13746 | 6 | — | 0170-catalogs.js |
| argSep | 13754 | 1 | — | 0170-catalogs.js |
| syntaxText | 13755 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13766 | 4 | — | 0170-catalogs.js |
| useItem | 13770 | 5 | — | 0170-catalogs.js |
| unitText | 13813 | 5 | — | 0170-catalogs.js |
| loadSugData | 13818 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13825 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13853 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13869 | 15 | — | 0170-catalogs.js |
| unitsIn | 13886 | 14 | — | 0170-catalogs.js |
| unitNote | 13900 | 1 | — | 0170-catalogs.js |
| conversionChips | 13940 | 13 | — | 0170-catalogs.js |
| nameChips | 13955 | 40 | — | 0170-catalogs.js |
| unitCategory | 13996 | 4 | — | 0170-catalogs.js |
| showSuggest | 14000 | 11 | — | 0170-catalogs.js |
| applySuggest | 14012 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14039 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14081 | 62 | — | 0170-catalogs.js |
| argContext | 14149 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14167 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14204 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14236 | 1 | — | 0180-plot.js |
| topParts | 14238 | 12 | — | 0180-plot.js |
| topEquals | 14251 | 9 | — | 0180-plot.js |
| polarText | 14261 | 1 | — | 0180-plot.js |
| lineItems | 14263 | 28 | — | 0180-plot.js |
| equal2dKey | 14295 | 1 | — | 0180-plot.js |
| equal2dFor | 14296 | 9 | — | 0180-plot.js |
| plotItems | 14305 | 7 | — | 0180-plot.js |
| itemDefines | 14315 | 1 | — | 0180-plot.js |
| boxKind | 14330 | 1 | — | 0180-plot.js |
| tRange | 14332 | 1 | — | 0180-plot.js |
| sampleCurve | 14334 | 28 | — | 0180-plot.js |
| marchCells | 14364 | 48 | — | 0180-plot.js |
| gridAxis | 14412 | 1 | — | 0180-plot.js |
| computeImplicit | 14414 | 50 | — | 0180-plot.js |
| implicitWindow | 14465 | 8 | — | 0180-plot.js |
| shownExpr | 14476 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14488 | 1 | — | 0190-sliders.js |
| fkLetters | 14491 | 4 | — | 0190-sliders.js |
| sliderLetters | 14495 | 10 | — | 0190-sliders.js |
| withSliders | 14506 | 4 | — | 0190-sliders.js |
| sliderOf | 14513 | 9 | — | 0190-sliders.js |
| sliderSet | 14522 | 5 | — | 0190-sliders.js |
| sliderValues | 14527 | 5 | — | 0190-sliders.js |
| sliderShown | 14532 | 1 | — | 0190-sliders.js |
| sliderBox | 14535 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14663 | 22 | — | 0190-sliders.js |
| sliderGif | 14687 | 39 | — | 0190-sliders.js |
| frameWithBand | 14727 | 12 | — | 0190-sliders.js |
| closedCurve | 14741 | 6 | — | 0190-sliders.js |
| selfCrossings | 14753 | 35 | — | 0190-sliders.js |
| crossesItself | 14788 | 40 | — | 0190-sliders.js |
| polarCover | 14837 | 42 | — | 0190-sliders.js |
| overlapShare | 14879 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14919 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14950 | 1 | — | 0190-sliders.js |
| curveValue | 14951 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14972 | 23 | — | 0190-sliders.js |
| computeCurves | 14995 | 12 | — | 0190-sliders.js |
| curvesBox | 15008 | 8 | — | 0190-sliders.js |
| drawCurves | 15016 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15036 | 10 | — | 0190-sliders.js |
| openPlot | 15046 | 213 | — | 0190-sliders.js |
| openPlotWith | 15267 | 30 | — | 0190-sliders.js |
| askEngine | 15302 | 4 | — | 0190-sliders.js |
| askNumber | 15311 | 4 | — | 0190-sliders.js |
| askText | 15317 | 1 | — | 0190-sliders.js |
| withoutC | 15321 | 8 | — | 0190-sliders.js |
| applyPending | 15330 | 45 | — | 0190-sliders.js |
| compute | 15375 | 98 | — | 0190-sliders.js |
| autoView | 15473 | 50 | — | 0190-sliders.js |
| ctlRoom | 15524 | 4 | — | 0190-sliders.js |
| withoutRoom | 15529 | 5 | — | 0190-sliders.js |
| gifRoom | 15535 | 5 | — | 0190-sliders.js |
| niceStep | 15540 | 6 | — | 0190-sliders.js |
| fmt | 15547 | 7 | — | 0190-sliders.js |
| gridValues | 15556 | 8 | — | 0190-sliders.js |
| viewOk | 15565 | 4 | — | 0190-sliders.js |
| draw | 15569 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15680 | 27 | — | 0190-sliders.js |
| shortValue | 15709 | 10 | — | 0190-sliders.js |
| zoom | 15719 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15750 | 134 | — | 0190-sliders.js |
| showPoint | 15884 | 22 | — | 0190-sliders.js |
| setItems | 15907 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15939 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15987 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15988 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15993 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16009 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16013 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16014 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16029 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16058 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16072 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16097 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16159 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16167 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16171 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16183 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16197 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16203 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16212 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16238 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16256 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16280 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16292 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16301 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16304 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16306 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16314 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16334 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16357 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16365 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16367 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16381 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16409 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16415 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16439 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16459 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16482 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16488 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16495 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16517 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16548 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16554 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16564 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16596 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16616 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16618 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16628 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16646 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16654 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16661 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16678 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16690 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16703 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16705 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16710 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16716 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16717 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16719 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16720 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16727 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16737 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16745 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16797 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16818 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16823 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16831 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16846 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16878 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16947 | 65 | — | 0230-area.js |
| syncAreaBox | 17013 | 8 | — | 0230-area.js |
| setAreaOpen | 17023 | 11 | — | 0230-area.js |
| revToggled | 17036 | 11 | — | 0230-area.js |
| revFailed | 17055 | 6 | — | 0230-area.js |
| revLit | 17061 | 1 | — | 0230-area.js |
| revTo3d | 17062 | 25 | — | 0230-area.js |
| revHint | 17089 | 13 | — | 0230-area.js |
| revReady | 17104 | 7 | — | 0230-area.js |
| buildShapes | 17115 | 27 | — | 0230-area.js |
| buildShapes2d | 17142 | 1 | — | 0230-area.js |
| drawShape2d | 17145 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17157 | 23 | — | 0230-area.js |
| areaG | 17180 | 1 | — | 0230-area.js |
| areaTyped | 17184 | 1 | — | 0230-area.js |
| areaPairChanged | 17185 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17257 | 16 | — | 0230-area.js |
| findCrossings | 17277 | 44 | — | 0230-area.js |
| crossingsOver | 17324 | 12 | — | 0230-area.js |
| short | 17337 | 1 | — | 0230-area.js |
| splitRoots | 17339 | 8 | — | 0230-area.js |
| computeArea | 17350 | 12 | — | 0230-area.js |
| areaNotDrawn | 17363 | 10 | — | 0230-area.js |
| areaKey | 17374 | 4 | — | 0230-area.js |
| showAreaMode | 17378 | 7 | — | 0230-area.js |
| setAreaMode | 17385 | 11 | — | 0230-area.js |
| revealArea | 17397 | 9 | — | 0230-area.js |
| computeAreaOnly | 17407 | 95 | — | 0230-area.js |
| seriesY | 17504 | 11 | — | 0230-area.js |
| drawArea | 17515 | 88 | — | 0230-area.js |
| fmtK | 17604 | 5 | — | 0230-area.js |
| revState | 17610 | 4 | — | 0230-area.js |
| revUndoable | 17614 | 12 | — | 0230-area.js |
| revRestore | 17626 | 7 | — | 0230-area.js |
| revOpen | 17634 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17653 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17654 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17656 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17661 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17673 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17676 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17689 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17704 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17753 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17760 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17767 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17778 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17801 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17822 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17836 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17846 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17850 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17905 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17907 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18053 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18080 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18171 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18317 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18349 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18362 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18378 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18379 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18381 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18393 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18406 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18413 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18417 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18428 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18634 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18651 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18817 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18835 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18838 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18862 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18882 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18889 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18914 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18927 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18993 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19106 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19141 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19154 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19184 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19206 | 1 | — | 0260-volume.js |
| shapeTo3d | 19208 | 7 | — | 0260-volume.js |
| buildVolume3d | 19215 | 146 | — | 0260-volume.js |
| volumeAuto | 19363 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19375 | 7 | — | 0260-volume.js |
| drawSphere | 19384 | 26 | — | 0260-volume.js |
| clearVolume | 19411 | 8 | — | 0260-volume.js |
| setVolumeShade | 19421 | 15 | — | 0260-volume.js |
| solidNow | 19444 | 7 | — | 0260-volume.js |
| showSolidValues | 19451 | 17 | — | 0260-volume.js |
| solidRefresh | 19469 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19474 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19481 | 30 | — | 0260-volume.js |
| volumeSetup | 19512 | 10 | — | 0260-volume.js |
| realRegion | 19532 | 10 | — | 0260-volume.js |
| findRealRegion | 19542 | 58 | — | 0260-volume.js |
| signChanges | 19601 | 9 | — | 0260-volume.js |
| polar | 19610 | 1 | — | 0260-volume.js |
| regionExpr | 19613 | 6 | — | 0260-volume.js |
| regionNumeric | 19621 | 10 | — | 0260-volume.js |
| regionDigits | 19632 | 1 | — | 0260-volume.js |
| regionExact | 19638 | 1 | — | 0260-volume.js |
| regionIntegral | 19641 | 8 | — | 0260-volume.js |
| aboutValue | 19650 | 1 | — | 0260-volume.js |
| computeVolume | 19653 | 32 | — | 0260-volume.js |
| encOffer | 19688 | 9 | — | 0260-volume.js |
| computeSurface | 19699 | 71 | — | 0260-volume.js |
| encD | 19793 | 1 | — | 0260-volume.js |
| encGrid | 19795 | 5 | — | 0260-volume.js |
| encParts | 19801 | 22 | — | 0260-volume.js |
| encEdge | 19825 | 14 | — | 0260-volume.js |
| nearSimples | 19840 | 12 | — | 0260-volume.js |
| nearSimple | 19852 | 1 | — | 0260-volume.js |
| shiftSq | 19854 | 1 | — | 0260-volume.js |
| encValues | 19856 | 1 | — | 0260-volume.js |
| encRound | 19858 | 39 | — | 0260-volume.js |
| encRect | 19899 | 33 | — | 0260-volume.js |
| encSum | 19934 | 28 | — | 0260-volume.js |
| encNumeric | 19964 | 6 | — | 0260-volume.js |
| encText | 19971 | 12 | — | 0260-volume.js |
| encExpr | 19985 | 13 | — | 0260-volume.js |
| encIntegral | 20000 | 20 | — | 0260-volume.js |
| encRegion | 20023 | 34 | — | 0260-volume.js |
| computeEnclosed | 20058 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20148 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20149 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20162 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20174 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20195 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20197 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20297 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20370 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20387 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20387 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20389 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20397 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20412 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20420 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20426 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20461 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20471 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20483 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20567 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20573 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20582 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20661 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20663 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20672 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20697 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20728 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20794 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20814 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20827 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20838 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20839 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20845 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20903 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20904 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20904 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20905 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20906 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20907 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20908 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20945 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20959 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20960 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20966 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20990 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20999 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21034 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21041 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21044 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21051 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21069 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21076 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21104 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21110 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21111 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21301 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21314 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21364 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21372 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21388 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21422 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21440 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21441 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21448 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21454 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21466 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21471 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21486 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21505 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21526 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21576 | 10 | — | 0290-3d-plot-1.js |
| labText | 21587 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21590 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21591 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21602 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21617 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21622 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21641 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21656 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21685 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21687 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21689 | 1 | — | 0290-3d-plot-1.js |
| digits | 21691 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21701 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21705 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21712 | 29 | — | 0290-3d-plot-1.js |
| digText | 21742 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21751 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21753 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21755 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21759 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21771 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21851 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21860 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21876 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21883 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22056 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22083 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22112 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22133 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22145 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22158 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22171 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22229 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22232 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22261 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22339 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22370 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22411 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22456 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22463 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22469 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22478 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22483 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22489 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22490 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22491 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22495 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22496 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22497 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22505 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22557 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22581 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22638 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22668 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22701 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22725 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22732 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22791 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22798 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23009 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23028 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23071 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23074 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23075 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23077 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23081 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23087 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23202 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23251 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23271 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23406 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23419 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23476 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23597 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23762 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23805 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24006 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24027 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24029 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24040 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24059 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24090 | 1 | — | 0310-3d-plot-3.js |
| pp | 24092 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24095 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24102 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24112 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24119 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24157 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24197 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24205 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24212 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24242 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24244 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24251 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24268 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24282 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24357 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24472 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24542 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24571 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24624 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24649 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24708 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24720 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24972 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24976 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25763 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25776 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25797 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25828 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26048 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26049 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26051 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26060 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26061 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26063 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26066 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26067 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26073 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26084 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26085 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26098 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26131 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26145 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26165 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26188 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26212 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26232 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26249 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26254 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26260 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26274 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26275 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26292 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26318 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26332 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26356 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26369 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26396 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26940 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26946 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26950 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26951 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26952 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26958 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26977 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27035 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27039 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27045 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27053 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27066 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27271 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27328 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27331 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27334 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27335 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27336 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27362 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27369 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27381 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27390 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27410 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27433 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27439 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27443 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27462 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27500 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27544 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27578 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27580 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27581 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27587 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27589 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27601 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27614 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27626 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27637 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27656 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27669 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27691 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27698 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27710 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27715 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27760 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27788 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27803 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27851 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28099 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28124 | 14 | — | 0380-user-definitions.js |
| noteNames | 28139 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28158 | 8 | — | 0380-user-definitions.js |
| noArgument | 28167 | 1 | — | 0380-user-definitions.js |
| savedForm | 28169 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28174 | 30 | — | 0380-user-definitions.js |
| renameDef | 28208 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28219 | 5 | — | 0380-user-definitions.js |
| defsNow | 28257 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28263 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28279 | 1 | — | 0380-user-definitions.js |
| openDefs | 28280 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28435 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28443 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28462 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28490 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28500 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28501 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28510 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28521 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28531 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28575 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28596 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28608 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28621 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28634 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28635 | 28 | — | 0400-history-search-selection.js |
| selKey | 28668 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28669 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28693 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28718 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28726 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28755 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28762 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28776 | 15 | — | 0400-history-search-selection.js |
| selMore | 28791 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28864 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28869 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28881 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28882 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28898 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28907 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28937 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28951 | 7 | — | 0410-memory-keys.js |
| showMemory | 28958 | 12 | — | 0410-memory-keys.js |
| memOp | 28976 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28996 | 1 | — | 0410-memory-keys.js |
| memRecall | 29005 | 3 | — | 0410-memory-keys.js |
| memAdd | 29010 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29080 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29095 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29112 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29117 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29134 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29144 | 5 | — | 0420-what-is-new.js |
| CARDS | 29151 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29159 | 5 | — | 0420-what-is-new.js |
| closeNews | 29166 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29167 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29211 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29234 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29238 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29251 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29279 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29285 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29293 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29298 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29307 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29357 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29359 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29375 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29385 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29395 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29403 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29405 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29426 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29448 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29466 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29475 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29492 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29495 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29501 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29510 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29520 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29531 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29556 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29560 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29567 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29588 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29589 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29603 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29609 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29615 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29630 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29734 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29741 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29769 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29775 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29784 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29791 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29798 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29804 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29809 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29814 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29815 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29816 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29825 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29830 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29841 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29848 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29872 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29875 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29892 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29923 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29933 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29938 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29941 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29944 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29948 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29959 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29978 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30200 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30217 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30219 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30227 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30231 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30238 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30247 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30254 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30261 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30284 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30285 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30289 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30301 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30315 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30377 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30410 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30497 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30510 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30547 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30549 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30551 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30554 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30561 | 1 | — | 0440-everyday-calculations.js |
| grown | 30564 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30566 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30645 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30647 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30686 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30696 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30711 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30712 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30715 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30717 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30730 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30735 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30739 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30798 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30808 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30818 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30916 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30990 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31039 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31116 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31160 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31170 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31230 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31237 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31239 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31259 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31260 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31261 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31263 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31266 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31267 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31313 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31328 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31332 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31338 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31344 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31391 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31407 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31409 | 5 | — | 0460-statistics-1.js |
| statNum | 31415 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31430 | 5 | — | 0460-statistics-1.js |
| statVal | 31439 | 4 | — | 0460-statistics-1.js |
| statPlain | 31451 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31462 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31474 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31486 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31499 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31506 | 4 | — | 0460-statistics-1.js |
| statMedian | 31516 | 1 | — | 0460-statistics-1.js |
| statSum | 31520 | 5 | — | 0460-statistics-1.js |
| statOne | 31526 | 17 | — | 0460-statistics-1.js |
| allSame | 31546 | 1 | — | 0460-statistics-1.js |
| statLine | 31549 | 17 | — | 0460-statistics-1.js |
| statR2 | 31568 | 10 | — | 0460-statistics-1.js |
| statModels | 31579 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31696 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31710 | 1 | — | 0460-statistics-1.js |
| notePut | 31711 | 1 | — | 0460-statistics-1.js |
| noteSum | 31712 | 1 | — | 0460-statistics-1.js |
| cellPut | 31715 | 1 | — | 0460-statistics-1.js |
| cellSum | 31716 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31717 | 21 | — | 0460-statistics-1.js |
| slipKey | 31766 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31768 | 155 | — | 0460-statistics-1.js |
| importDecode | 31940 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31958 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31979 | 7 | — | 0460-statistics-1.js |
| importParse | 31987 | 33 | — | 0460-statistics-1.js |
| importFailText | 32020 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32034 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32049 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32125 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32149 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32155 | 2 | — | 0460-statistics-1.js |
| noteWord | 32159 | 1 | — | 0460-statistics-1.js |
| noteUses | 32161 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32175 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32865 | 9 | — | 0470-statistics-2.js |
| DISTS | 32875 | 7 | — | 0470-statistics-2.js |
| distCheck | 32884 | 7 | — | 0470-statistics-2.js |
| distPdf | 32892 | 14 | — | 0470-statistics-2.js |
| distMoments | 32927 | 7 | — | 0470-statistics-2.js |
| distRange | 32934 | 8 | — | 0470-statistics-2.js |
| distExpr | 32948 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32963 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32983 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33026 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33054 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33070 | 8 | — | 0470-statistics-2.js |
| tickNum | 33078 | 1 | — | 0470-statistics-2.js |
| binStep | 33082 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33093 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33095 | 1 | — | 0470-statistics-2.js |
| statsNow | 33101 | 1 | — | 0470-statistics-2.js |
| statsWith | 33108 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33120 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33143 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33157 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33911 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33917 | 5 | — | 0470-statistics-2.js |
| unitKind | 33935 | 1 | — | 0470-statistics-2.js |
| convUnits | 33938 | 1 | — | 0470-statistics-2.js |
| unitShort | 33940 | 1 | — | 0470-statistics-2.js |
| unitName | 33942 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33944 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33945 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33947 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33949 | 4 | — | 0470-statistics-2.js |
| plainText | 33959 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33961 | 6 | — | 0470-statistics-2.js |
| currencySign | 33968 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33975 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33981 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33983 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33986 | 1 | — | 0470-statistics-2.js |
| unitParts | 33988 | 13 | — | 0470-statistics-2.js |
| unitWords | 34002 | 1 | — | 0470-statistics-2.js |
| unitFind | 34004 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34026 | 33 | — | 0470-statistics-2.js |
| openConverter | 34061 | 5 | — | 0470-statistics-2.js |
| convertPane | 34073 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34080 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34542 | 6 | — | 0480-tools-1.js |
| toolTexts | 34553 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34566 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34575 | 4 | — | 0480-tools-1.js |
| toolMoment | 34584 | 1 | — | 0480-tools-1.js |
| toolCopy | 34585 | 1 | — | 0480-tools-1.js |
| toolKeep | 34586 | 1 | — | 0480-tools-1.js |
| toolMemo | 34588 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34589 | 1 | — | 0480-tools-1.js |
| itApi | 34590 | 8 | — | 0480-tools-1.js |
| loadCAD | 34599 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34605 | 4 | — | 0480-tools-1.js |
| cadApi | 34609 | 12 | — | 0480-tools-1.js |
| openCAD | 34621 | 4 | — | 0480-tools-1.js |
| pickCad | 34627 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34652 | 8 | — | 0480-tools-1.js |
| cadArrived | 34660 | 26 | — | 0480-tools-1.js |
| loadAR | 34687 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34690 | 4 | — | 0480-tools-1.js |
| arApi | 34696 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34703 | 3 | — | 0480-tools-1.js |
| loadTech | 34709 | 4 | — | 0480-tools-1.js |
| jsonOf | 34713 | 1 | — | 0480-tools-1.js |
| techApi | 34714 | 23 | — | 0480-tools-1.js |
| openTech | 34737 | 3 | — | 0480-tools-1.js |
| openToolLine | 34741 | 1 | — | 0480-tools-1.js |
| itKindOf | 34746 | 17 | — | 0480-tools-1.js |
| itWork | 34763 | 4 | — | 0480-tools-1.js |
| itPreview | 34768 | 8 | — | 0480-tools-1.js |
| itCommit | 34777 | 13 | — | 0480-tools-1.js |
| updateItBand | 34793 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34809 | 3 | — | 0480-tools-1.js |
| useTool | 34812 | 12 | — | 0480-tools-1.js |
| toolRow | 34824 | 5 | — | 0480-tools-1.js |
| openTools | 34830 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34898 | 2 | — | 0480-tools-1.js |
| PV | 34901 | 23 | — | 0480-tools-1.js |
| PHYS | 34926 | 146 | — | 0480-tools-1.js |
| typedSig | 35074 | 8 | — | 0480-tools-1.js |
| sigRound | 35086 | 17 | — | 0480-tools-1.js |
| unitShow | 35104 | 1 | — | 0480-tools-1.js |
| supNum | 35105 | 1 | — | 0480-tools-1.js |
| unitDim | 35108 | 8 | — | 0480-tools-1.js |
| closedExpr | 35119 | 1 | — | 0480-tools-1.js |
| physValue | 35120 | 16 | — | 0480-tools-1.js |
| physParse | 35137 | 6 | — | 0480-tools-1.js |
| physAsk | 35156 | 1 | — | 0480-tools-1.js |
| physGate | 35158 | 21 | — | 0480-tools-1.js |
| physSolve | 35179 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35231 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35428 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35429 | 1 | — | 0480-tools-1.js |
| prRng | 35432 | 5 | — | 0480-tools-1.js |
| prGcd | 35437 | 1 | — | 0480-tools-1.js |
| prQ | 35438 | 1 | — | 0480-tools-1.js |
| prQtext | 35439 | 1 | — | 0480-tools-1.js |
| prPoly | 35442 | 9 | — | 0480-tools-1.js |
| prMake | 35452 | 75 | — | 0480-tools-1.js |
| prSteps | 35528 | 1 | — | 0480-tools-1.js |
| prAsk | 35529 | 6 | — | 0480-tools-1.js |
| prAnswer | 35536 | 8 | — | 0480-tools-1.js |
| prParts | 35545 | 7 | — | 0480-tools-1.js |
| prJudge | 35553 | 23 | — | 0480-tools-1.js |
| prHint | 35577 | 11 | — | 0480-tools-1.js |
| prRedo | 35588 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35589 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35590 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35594 | 2 | — | 0480-tools-1.js |
| prIsIT | 35596 | 1 | — | 0480-tools-1.js |
| prSub | 35597 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35598 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35599 | 76 | — | 0480-tools-1.js |
| prAskIT | 35675 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35701 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35713 | 18 | — | 0480-tools-1.js |
| prHintIT | 35732 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35760 | 32 | — | 0480-tools-1.js |
| itGoName | 35908 | 6 | — | 0490-tools-2.js |
| itGo | 35914 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35919 | 23 | — | 0490-tools-2.js |
| openITIndex | 35942 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35956 | 13 | — | 0490-tools-2.js |
| prPrint | 35969 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35979 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36089 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36173 | 1 | — | 0490-tools-2.js |
| cardOf | 36182 | 1 | — | 0490-tools-2.js |
| levelName | 36183 | 1 | — | 0490-tools-2.js |
| openLearn | 36184 | 31 | — | 0490-tools-2.js |
| cardGraph | 36216 | 37 | — | 0490-tools-2.js |
| cardExample | 36257 | 18 | — | 0490-tools-2.js |
| cardSection | 36275 | 1 | — | 0490-tools-2.js |
| symLearned | 36292 | 1 | — | 0490-tools-2.js |
| symDictInto | 36293 | 25 | — | 0490-tools-2.js |
| symExample | 36322 | 7 | — | 0490-tools-2.js |
| symSlider | 36330 | 28 | — | 0490-tools-2.js |
| openSymCard | 36359 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36386 | 33 | — | 0490-tools-2.js |
| openCard | 36420 | 35 | — | 0490-tools-2.js |
| autoArgs | 36456 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36457 | 27 | — | 0490-tools-2.js |
| keyWhere | 36488 | 8 | — | 0490-tools-2.js |
| howShown | 36496 | 1 | — | 0490-tools-2.js |
| howGo | 36497 | 1 | — | 0490-tools-2.js |
| howRow | 36498 | 9 | — | 0490-tools-2.js |
| cardForLine | 36508 | 24 | — | 0490-tools-2.js |
| cardKeys | 36533 | 1 | — | 0490-tools-2.js |
| cardHow | 36538 | 7 | — | 0490-tools-2.js |
| lsE | 36546 | 1 | — | 0490-tools-2.js |
| lsS | 36547 | 1 | — | 0490-tools-2.js |
| ownText | 36549 | 1 | — | 0490-tools-2.js |
| lessonFill | 36560 | 10 | — | 0490-tools-2.js |
| prHow | 36572 | 1 | — | 0490-tools-2.js |
| unitSheet | 36575 | 10 | — | 0490-tools-2.js |
| newestLine | 36588 | 1 | — | 0490-tools-2.js |
| openToolId | 36589 | 1 | — | 0490-tools-2.js |
| open3dTry | 36598 | 7 | — | 0490-tools-2.js |
| needLine | 36605 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36606 | 36 | — | 0490-tools-2.js |
| openAppCard | 36642 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36661 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36666 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36674 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36686 | 8 | — | 0500-lists.js |
| openLists | 36694 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36718 | 2 | — | 0510-result-actions.js |
| copyActs | 36720 | 1 | — | 0510-result-actions.js |
| valueSheet | 36721 | 6 | — | 0510-result-actions.js |
| resultSheet | 36735 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36748 | 7 | — | 0510-result-actions.js |
| keepResult | 36763 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36773 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36949 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37157 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37199 | 1 | — | 0520-settings.js |
| updateChips | 37200 | 12 | — | 0520-settings.js |
| fitBar | 37220 | 6 | — | 0520-settings.js |
| fitEntry | 37245 | 28 | — | 0520-settings.js |
| fieldInSight | 37275 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37285 | 10 | — | 0520-settings.js |
| precisionOther | 37296 | 6 | — | 0520-settings.js |
| cycle | 37302 | 7 | — | 0520-settings.js |
| quickNow | 37313 | 1 | — | 0520-settings.js |
| quickSheet | 37314 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37336 | 6 | — | 0520-settings.js |
| saveSettings | 37347 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37365 | 5 | — | 0530-about.js |
| shareApp | 37371 | 6 | — | 0530-about.js |
| sendFeedback | 37379 | 9 | — | 0530-about.js |
| openAbout | 37388 | 53 | — | 0530-about.js |
| loadLicenses | 37442 | 10 | — | 0530-about.js |
| openLicenses | 37452 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37481 | 1 | — | 0540-pro.js |
| proPrompt | 37487 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37524 | 5 | — | 0540-pro.js |
| openTerms | 37532 | 1 | — | 0540-pro.js |
| cautionLine | 37538 | 4 | — | 0540-pro.js |
| joinSentences | 37543 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37548 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37560 | 1 | — | 0540-pro.js |
| PRO_LINE | 37562 | 24 | — | 0540-pro.js |
| PRO_INFO | 37587 | 32 | — | 0540-pro.js |
| proFeatures | 37623 | 7 | — | 0540-pro.js |
| proIco | 37653 | 6 | — | 0540-pro.js |
| freeFeatures | 37660 | 6 | — | 0540-pro.js |
| openPro | 37666 | 7 | — | 0540-pro.js |
| proStrip | 37677 | 18 | — | 0540-pro.js |
| fillPro | 37695 | 78 | — | 0540-pro.js |
| buyPro | 37773 | 4 | — | 0540-pro.js |
| restorePro | 37777 | 5 | — | 0540-pro.js |
| proChanged | 37783 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37799 | 30 | — | 0550-export.js |
| plainNumber | 37834 | 4 | — | 0550-export.js |
| clearHistImport | 37846 | 4 | histImport | 0550-export.js |
| importHistory | 37850 | 6 | histImport | 0550-export.js |
| csvContext | 37871 | 6 | — | 0550-export.js |
| readContext | 37877 | 13 | — | 0550-export.js |
| mapSnapshot | 37890 | 1 | — | 0550-export.js |
| fitFormOk | 37895 | 1 | — | 0550-export.js |
| histArith | 37896 | 1 | — | 0550-export.js |
| histValueOk | 37897 | 1 | — | 0550-export.js |
| saysExact | 37900 | 1 | — | 0550-export.js |
| keptValueOk | 37901 | 1 | — | 0550-export.js |
| histDec | 37909 | 1 | — | 0550-export.js |
| histKindCell | 37917 | 1 | — | 0550-export.js |
| histValueCell | 37925 | 1 | — | 0550-export.js |
| histSolFits | 37928 | 9 | — | 0550-export.js |
| histValueFits | 37940 | 21 | — | 0550-export.js |
| histToolFromFile | 37965 | 15 | — | 0550-export.js |
| exprForm | 37984 | 1 | — | 0550-export.js |
| histKeyExpr | 37985 | 1 | — | 0550-export.js |
| histFromComma | 37987 | 7 | — | 0550-export.js |
| histFromFile | 37998 | 6 | — | 0550-export.js |
| histExprFromFile | 38007 | 4 | — | 0550-export.js |
| histMinute | 38013 | 1 | — | 0550-export.js |
| histFileSame | 38026 | 23 | — | 0550-export.js |
| histAnswerKey | 38052 | 6 | — | 0550-export.js |
| histSameLine | 38061 | 2 | — | 0550-export.js |
| renumberRead | 38067 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38082 | 6 | — | 0550-export.js |
| parseHistoryFile | 38089 | 98 | — | 0550-export.js |
| histCsvKey | 38212 | 1 | — | 0550-export.js |
| readHistoryFile | 38221 | 85 | histPinned | 0550-export.js |
| historyFileText | 38310 | 1 | — | 0550-export.js |
| exportHistory | 38313 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38337 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38342 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38350 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38360 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38366 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38375 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38393 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38423 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38446 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38458 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38469 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38507 | 7 | — | 0570-back-pause.js |
| resetKeys | 38518 | 5 | — | 0570-back-pause.js |
| resetSheet | 38523 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38548 | 12 | — | 0570-back-pause.js |
| undoReady | 38562 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38566 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38568 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38571 | 7 | — | 0570-back-pause.js |
| resetAll | 38578 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38608 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38617 | 23 | — | 0570-back-pause.js |
| defsOf | 38640 | 1 | — | 0570-back-pause.js |
| namesGone | 38642 | 10 | — | 0570-back-pause.js |
| putBackLater | 38655 | 7 | — | 0570-back-pause.js |
| lostSheet | 38664 | 10 | — | 0570-back-pause.js |
| resetUndo | 38674 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38735 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38744 | 4 | — | 0570-back-pause.js |
| plainObj | 38748 | 1 | — | 0570-back-pause.js |
| keptInner | 38750 | 1 | — | 0570-back-pause.js |
| nameOk | 38752 | 1 | — | 0570-back-pause.js |
| textOk | 38753 | 1 | — | 0570-back-pause.js |
| defVarOk | 38754 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38755 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38758 | 2 | — | 0570-back-pause.js |
| backupValue | 38761 | 57 | — | 0570-back-pause.js |
| backupCheck | 38821 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38870 | 4 | — | 0570-back-pause.js |
| utf8Size | 38895 | 10 | — | 0570-back-pause.js |
| megabytes | 38905 | 1 | — | 0570-back-pause.js |
| groupedInt | 38906 | 1 | — | 0570-back-pause.js |
| backupOver | 38908 | 35 | — | 0570-back-pause.js |
| backupData | 38944 | 24 | — | 0570-back-pause.js |
| backupExport | 38968 | 31 | — | 0570-back-pause.js |
| backupSaved | 39000 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39014 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39032 | 13 | — | 0570-back-pause.js |
| backupArrived | 39046 | 7 | — | 0570-back-pause.js |
| backupSheet | 39054 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39084 | 1 | — | 0570-back-pause.js |
| defineEach | 39086 | 13 | — | 0570-back-pause.js |
| backupApply | 39099 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39150 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39151 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39184 | 3 | — | 0580-boot.js |
| activeSkin | 39187 | 1 | — | 0580-boot.js |
| skinFace | 39189 | 6 | — | 0580-boot.js |
| openSettingAt | 39196 | 8 | — | 0580-boot.js |
| openThemes | 39205 | 5 | — | 0580-boot.js |
| closeSkinTip | 39215 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39216 | 21 | skinTip | 0580-boot.js |
| tellBars | 39240 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39250 | 7 | — | 0580-boot.js |
| addKeyHint | 39258 | 4 | — | 0580-boot.js |
| syncKeyHints | 39262 | 6 | — | 0580-boot.js |
| fitKeyHints | 39270 | 13 | — | 0580-boot.js |
| applyTheme | 39284 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39315 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39340 | 19 | — | 0580-boot.js |
| chooseLanguage | 39362 | 5 | — | 0580-boot.js |
| langAutoLabel | 39368 | 5 | — | 0580-boot.js |
| langAutoNote | 39373 | 1 | — | 0580-boot.js |
| setLanguage | 39374 | 27 | — | 0580-boot.js |
| laterScript | 39430 | 23 | — | 0580-boot.js |
| holdTaps | 39455 | 18 | — | 0580-boot.js |
| readKatex | 39474 | 19 | — | 0580-boot.js |
| wordsMoved | 39497 | 7 | — | 0580-boot.js |
| afterStart | 39504 | 1 | — | 0580-boot.js |
| boot | 39505 | 34 | — | 0580-boot.js |
| startEngine | 39541 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39543 | 46 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39589 | 7 | — | 0580-boot.js |
