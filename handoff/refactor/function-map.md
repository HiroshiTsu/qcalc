# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,604、ページの関数の一番上の関数 1,816、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24957 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33150 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32168 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26377 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5894 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34073 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24701 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27832 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29971 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15027 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36942 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18409 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27047 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23786 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9881 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21092 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35224 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22779 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21864 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18632 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12405 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23578 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31761 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28261 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19196 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34919 | 146 | tools | 0480-tools-1.js |
| revShells | 17888 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18152 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5190 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15731 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12575 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11623 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28442 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8989 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28555 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32040 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 62 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13767 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39142 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5816 | 4 | 2 | commit, commitWork |
| stopping | 5816 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39207 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3698 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5816 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13088 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13767 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37836 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38450 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3698 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29387 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37348 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3698 | 2 | 1 | exprChanged |
| busyTimer | 5816 | 2 | 1 | commitWork |
| flashTimer | 6187 | 2 | 1 | flashRecorded |
| iRad | 16142 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3622 | 44 | — | 0090-elements-2.js |
| stopped | 3667 | 1 | — | 0090-elements-2.js |
| partOnly | 3669 | 14 | — | 0090-elements-2.js |
| leftOver | 3684 | 4 | — | 0090-elements-2.js |
| normalizeField | 3688 | 7 | — | 0090-elements-2.js |
| draftNow | 3700 | 1 | — | 0090-elements-2.js |
| noteField | 3705 | 9 | — | 0090-elements-2.js |
| stepField | 3714 | 13 | — | 0090-elements-2.js |
| syncTyping | 3750 | 1 | — | 0090-elements-2.js |
| exprChanged | 3751 | 21 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3774 | 1 | — | 0090-elements-2.js |
| asRead | 3775 | 1 | — | 0090-elements-2.js |
| treeProblem | 3783 | 28 | — | 0090-elements-2.js |
| isOpen | 3812 | 1 | — | 0090-elements-2.js |
| updateMathView | 3816 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3849 | 9 | — | 0090-elements-2.js |
| mathMarks | 3861 | 9 | — | 0090-elements-2.js |
| naturalSource | 3876 | 8 | — | 0090-elements-2.js |
| revealAt | 3884 | 10 | — | 0090-elements-2.js |
| revealIn | 3895 | 5 | — | 0090-elements-2.js |
| inputNotes | 3946 | 72 | — | 0090-elements-2.js |
| withNotes | 4020 | 10 | — | 0090-elements-2.js |
| previewFor | 4032 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4057 | 9 | — | 0090-elements-2.js |
| previewRefs | 4069 | 9 | — | 0090-elements-2.js |
| stopPreview | 4080 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4081 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4120 | 17 | — | 0090-elements-2.js |
| resultOf | 4139 | 1 | — | 0090-elements-2.js |
| shownText | 4140 | 6 | — | 0090-elements-2.js |
| displayResult | 4146 | 7 | — | 0090-elements-2.js |
| typedAgain | 4157 | 5 | — | 0090-elements-2.js |
| copyResultText | 4162 | 5 | — | 0090-elements-2.js |
| latexOf | 4170 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4204 | 20 | — | 0090-elements-2.js |
| ungroupText | 4226 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4232 | 4 | — | 0090-elements-2.js |
| resultText | 4236 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4247 | 40 | — | 0090-elements-2.js |
| supText | 4300 | 1 | — | 0090-elements-2.js |
| topApprox | 4302 | 13 | — | 0090-elements-2.js |
| answerWords | 4318 | 6 | — | 0090-elements-2.js |
| resultLines | 4325 | 7 | — | 0090-elements-2.js |
| hasUnits | 4333 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4341 | 7 | — | 0090-elements-2.js |
| numberNodes | 4351 | 41 | — | 0090-elements-2.js |
| plainInto | 4393 | 14 | — | 0090-elements-2.js |
| groupText | 4413 | 14 | — | 0090-elements-2.js |
| mathWords | 4431 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4495 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4526 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4563 | 7 | — | 0090-elements-2.js |
| showResult | 4570 | 20 | — | 0090-elements-2.js |
| showReply | 4590 | 1 | — | 0090-elements-2.js |
| fitLines | 4593 | 34 | — | 0090-elements-2.js |
| isMathWord | 4630 | 1 | — | 0090-elements-2.js |
| mathResult | 4633 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4847 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4848 | 6 | — | 0090-elements-2.js |
| argName | 4934 | 8 | — | 0090-elements-2.js |
| argNames | 4942 | 1 | — | 0090-elements-2.js |
| kindText | 4943 | 7 | — | 0090-elements-2.js |
| localMessage | 4952 | 16 | — | 0090-elements-2.js |
| sayable | 4976 | 1 | — | 0090-elements-2.js |
| POLE | 4977 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4978 | 1 | — | 0090-elements-2.js |
| typedCall | 4980 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4984 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4995 | 1 | — | 0100-giac-1.js |
| casKind | 4999 | 4 | — | 0100-giac-1.js |
| lateReply | 5003 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5005 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5018 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5019 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5029 | 7 | — | 0100-giac-1.js |
| casHint | 5037 | 13 | — | 0100-giac-1.js |
| casLoad | 5053 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5057 | 9 | — | 0100-giac-1.js |
| casFailText | 5068 | 1 | — | 0100-giac-1.js |
| casPlain | 5075 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5076 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5081 | 6 | — | 0100-giac-1.js |
| casChecks | 5090 | 1 | — | 0100-giac-1.js |
| casSame | 5091 | 1 | — | 0100-giac-1.js |
| casClose | 5091 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5092 | 1 | — | 0100-giac-1.js |
| casCheck | 5092 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5099 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5129 | 21 | — | 0100-giac-1.js |
| casAngled | 5155 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5161 | 16 | — | 0100-giac-1.js |
| casSigned | 5180 | 9 | — | 0100-giac-1.js |
| casTry | 5190 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5338 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5361 | 65 | — | 0100-giac-1.js |
| whyNone | 5427 | 6 | — | 0100-giac-1.js |
| topArgs | 5434 | 10 | — | 0100-giac-1.js |
| orderNote | 5446 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5449 | 1 | — | 0100-giac-1.js |
| engineForm | 5450 | 1 | — | 0100-giac-1.js |
| exactAgain | 5461 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5472 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5510 | 15 | — | 0100-giac-1.js |
| quantityName | 5525 | 1 | — | 0100-giac-1.js |
| dimText | 5527 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5539 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5549 | 11 | — | 0100-giac-1.js |
| targetOf | 5561 | 19 | — | 0100-giac-1.js |
| dimSum | 5581 | 1 | — | 0100-giac-1.js |
| powersOf | 5582 | 1 | — | 0100-giac-1.js |
| sourceOf | 5584 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5603 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5604 | 1 | — | 0100-giac-1.js |
| otherKind | 5605 | 1 | — | 0100-giac-1.js |
| nearKind | 5608 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5666 | 25 | — | 0100-giac-1.js |
| showPreview | 5699 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5711 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5712 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5713 | 39 | — | 0100-giac-1.js |
| inchHint | 5755 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5769 | 1 | — | 0100-giac-1.js |
| symbolNote | 5772 | 21 | — | 0100-giac-1.js |
| inNote | 5794 | 4 | — | 0100-giac-1.js |
| inchNote | 5798 | 10 | — | 0100-giac-1.js |
| cutMessage | 5809 | 6 | — | 0100-giac-1.js |
| STARTING | 5816 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5831 | 1 | — | 0100-giac-1.js |
| fieldStep | 5832 | 1 | — | 0100-giac-1.js |
| later | 5833 | 1 | — | 0100-giac-1.js |
| waits | 5834 | 1 | — | 0100-giac-1.js |
| commit | 5855 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5874 | 5 | — | 0100-giac-1.js |
| unanswered | 5881 | 7 | — | 0100-giac-1.js |
| exactCame | 5891 | 3 | — | 0100-giac-1.js |
| commitWork | 5894 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6179 | 1 | — | 0100-giac-1.js |
| keptStale | 6180 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6184 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6188 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6199 | 11 | — | 0100-giac-1.js |
| keepLine | 6210 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6251 | 20 | — | 0100-giac-1.js |
| releaseKept | 6273 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6305 | 1 | — | 0100-giac-1.js |
| keptCut | 6312 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6363 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6388 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6421 | 16 | — | 0100-giac-1.js |
| definitionKept | 6439 | 23 | — | 0100-giac-1.js |
| definitionMade | 6462 | 11 | — | 0100-giac-1.js |
| setInput | 6473 | 12 | — | 0100-giac-1.js |
| hasAns | 6491 | 1 | — | 0110-giac-2.js |
| ansResolved | 6492 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6513 | 7 | — | 0110-giac-2.js |
| announce | 6545 | 7 | — | 0110-giac-2.js |
| formBoxes | 6578 | 1 | — | 0110-giac-2.js |
| cfRow | 6580 | 1 | — | 0110-giac-2.js |
| cfCol | 6581 | 1 | — | 0110-giac-2.js |
| cfOp | 6582 | 1 | — | 0110-giac-2.js |
| cfBig | 6583 | 1 | — | 0110-giac-2.js |
| cfT | 6584 | 1 | — | 0110-giac-2.js |
| cfLbl | 6585 | 1 | — | 0110-giac-2.js |
| textWidth | 6685 | 1 | — | 0110-giac-2.js |
| cfTeX | 6687 | 1 | — | 0110-giac-2.js |
| renderTeX | 6688 | 4 | — | 0110-giac-2.js |
| scanBox | 6696 | 11 | — | 0110-giac-2.js |
| boxText | 6708 | 5 | — | 0110-giac-2.js |
| asUnknown | 6716 | 5 | — | 0110-giac-2.js |
| formUnknown | 6724 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6726 | 9 | — | 0110-giac-2.js |
| formVar | 6736 | 5 | — | 0110-giac-2.js |
| formValue | 6741 | 10 | — | 0110-giac-2.js |
| eqNames | 6752 | 4 | — | 0110-giac-2.js |
| countEq | 6756 | 1 | — | 0110-giac-2.js |
| formProblems | 6758 | 36 | — | 0110-giac-2.js |
| formMissing | 6795 | 9 | — | 0110-giac-2.js |
| openForm | 6805 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6928 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6990 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7014 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7064 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7068 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7103 | 7 | — | 0110-giac-2.js |
| showCellPos | 7110 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7115 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7144 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7154 | 1 | — | 0110-giac-2.js |
| buildEquations | 7155 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7189 | 2 | — | 0110-giac-2.js |
| removeEquation | 7191 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7202 | 6 | — | 0110-giac-2.js |
| eqSide | 7209 | 5 | — | 0110-giac-2.js |
| solveExpr | 7214 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7228 | 4 | — | 0110-giac-2.js |
| closeForm | 7232 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7244 | 4 | — | 0110-giac-2.js |
| focusBox | 7251 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7260 | 11 | — | 0110-giac-2.js |
| formEnter | 7274 | 17 | — | 0110-giac-2.js |
| formChanged | 7291 | 68 | — | 0110-giac-2.js |
| revealResult | 7363 | 14 | — | 0110-giac-2.js |
| formInsert | 7378 | 17 | — | 0110-giac-2.js |
| formCalculate | 7395 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7428 | 8 | — | 0110-giac-2.js |
| formRestore | 7436 | 8 | — | 0110-giac-2.js |
| formRemember | 7445 | 19 | — | 0110-giac-2.js |
| keepDraft | 7467 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7472 | 5 | — | 0110-giac-2.js |
| formStep | 7478 | 14 | — | 0110-giac-2.js |
| formClear | 7492 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7503 | 23 | — | 0110-giac-2.js |
| matrixCells | 7527 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7537 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7550 | 8 | — | 0110-giac-2.js |
| tableIn | 7567 | 18 | — | 0110-giac-2.js |
| splitRow | 7585 | 1 | — | 0110-giac-2.js |
| pasteValue | 7601 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7609 | 10 | — | 0110-giac-2.js |
| pastedValues | 7620 | 7 | — | 0110-giac-2.js |
| pastedCells | 7628 | 8 | — | 0110-giac-2.js |
| pasteText | 7638 | 6 | — | 0110-giac-2.js |
| clipApi | 7647 | 1 | — | 0110-giac-2.js |
| clipShow | 7650 | 4 | — | 0110-giac-2.js |
| clipLook | 7654 | 8 | — | 0110-giac-2.js |
| clipPaste | 7662 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7675 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7744 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7753 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7782 | 27 | — | 0110-giac-2.js |
| parseBlock | 7810 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7824 | 21 | — | 0110-giac-2.js |
| formPaste | 7845 | 28 | — | 0110-giac-2.js |
| splitTop | 7875 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7886 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7929 | 9 | — | 0110-giac-2.js |
| hasX | 7944 | 1 | — | 0110-giac-2.js |
| r6 | 7945 | 1 | — | 0110-giac-2.js |
| eqVars | 7946 | 4 | — | 0110-giac-2.js |
| formGraphable | 7950 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7970 | 12 | — | 0110-giac-2.js |
| around | 7982 | 1 | — | 0110-giac-2.js |
| pairText | 7984 | 1 | — | 0110-giac-2.js |
| formGraph | 7985 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8069 | 11 | — | 0120-giac-3.js |
| plotSystem | 8081 | 15 | — | 0120-giac-3.js |
| matrixRows | 8107 | 15 | — | 0120-giac-3.js |
| graphRoute | 8122 | 39 | — | 0120-giac-3.js |
| graphOf | 8161 | 23 | — | 0120-giac-3.js |
| graphLabel | 8185 | 2 | — | 0120-giac-3.js |
| plottable | 8192 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8201 | 1 | — | 0120-giac-3.js |
| beforeClose | 8203 | 4 | — | 0120-giac-3.js |
| selectBox | 8209 | 17 | — | 0120-giac-3.js |
| firstPart | 8228 | 1 | — | 0120-giac-3.js |
| referenceParts | 8242 | 1 | — | 0120-giac-3.js |
| referenceText | 8243 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8244 | 1 | — | 0120-giac-3.js |
| lineRefs | 8246 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8247 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8274 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8296 | 1 | — | 0120-giac-3.js |
| asValue | 8299 | 1 | — | 0120-giac-3.js |
| refsPut | 8301 | 23 | — | 0120-giac-3.js |
| putAns | 8330 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8341 | 1 | — | 0120-giac-3.js |
| isOwnName | 8352 | 1 | — | 0120-giac-3.js |
| ansApart | 8353 | 1 | — | 0120-giac-3.js |
| ansFixed | 8354 | 12 | — | 0120-giac-3.js |
| ansNot | 8366 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8380 | 1 | — | 0120-giac-3.js |
| hasConstant | 8413 | 4 | — | 0120-giac-3.js |
| rowValue | 8418 | 9 | — | 0120-giac-3.js |
| wrapValue | 8432 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8435 | 7 | — | 0120-giac-3.js |
| roundHowText | 8443 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8449 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8455 | 1 | — | 0120-giac-3.js |
| sureZeros | 8460 | 6 | — | 0120-giac-3.js |
| endsOf | 8467 | 4 | — | 0120-giac-3.js |
| farFrom | 8472 | 8 | — | 0120-giac-3.js |
| halfUlp | 8481 | 1 | — | 0120-giac-3.js |
| keptValue | 8489 | 11 | — | 0120-giac-3.js |
| applyUnc | 8502 | 1 | — | 0120-giac-3.js |
| settlePM | 8507 | 1 | — | 0120-giac-3.js |
| settleUnc | 8512 | 24 | — | 0120-giac-3.js |
| pmRight | 8553 | 1 | — | 0120-giac-3.js |
| lossKind | 8554 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8569 | 1 | — | 0120-giac-3.js |
| lossFound | 8573 | 18 | — | 0120-giac-3.js |
| settleLoss | 8593 | 35 | — | 0120-giac-3.js |
| lossPreview | 8630 | 6 | — | 0120-giac-3.js |
| decParts | 8638 | 1 | — | 0120-giac-3.js |
| sigDigits | 8640 | 1 | — | 0120-giac-3.js |
| roundSig | 8642 | 1 | — | 0120-giac-3.js |
| decAgree | 8644 | 1 | — | 0120-giac-3.js |
| curPrecision | 8646 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8650 | 1 | — | 0120-giac-3.js |
| ansBack | 8666 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8684 | 1 | — | 0120-giac-3.js |
| bigGet | 8690 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8693 | 1 | — | 0120-giac-3.js |
| bigTried | 8694 | 1 | — | 0120-giac-3.js |
| hpGet | 8695 | 1 | — | 0120-giac-3.js |
| selUnc | 8699 | 5 | — | 0120-giac-3.js |
| lineUsable | 8705 | 1 | — | 0120-giac-3.js |
| refApprox | 8707 | 7 | — | 0120-giac-3.js |
| refineRefs | 8718 | 36 | — | 0120-giac-3.js |
| askExact | 8764 | 8 | — | 0120-giac-3.js |
| askValue | 8772 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8788 | 23 | — | 0120-giac-3.js |
| knowSure | 8813 | 26 | — | 0120-giac-3.js |
| sureRefs | 8840 | 6 | — | 0120-giac-3.js |
| lineAgain | 8851 | 1 | — | 0120-giac-3.js |
| ungrouped | 8852 | 1 | — | 0120-giac-3.js |
| bigExact | 8853 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8894 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8906 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8912 | 4 | — | 0120-giac-3.js |
| insertResult | 8917 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8956 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8965 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8967 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8973 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8974 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8982 | 1 | — | 0120-giac-3.js |
| renderHistory | 8990 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9029 | 6 | — | 0120-giac-3.js |
| drawOlder | 9035 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9053 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9057 | 12 | — | 0120-giac-3.js |
| historyItem | 9070 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9133 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9159 | 16 | — | 0120-giac-3.js |
| oneItems | 9182 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9183 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9184 | 11 | — | 0120-giac-3.js |
| oneLines | 9195 | 14 | — | 0120-giac-3.js |
| edgeFade | 9211 | 6 | — | 0120-giac-3.js |
| fadeSel | 9221 | 1 | — | 0120-giac-3.js |
| fadesIn | 9222 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9235 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9248 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9279 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9331 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9332 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9340 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9375 | 1 | — | 0120-giac-3.js |
| historyMenu | 9376 | 93 | — | 0120-giac-3.js |
| functionOfX | 9471 | 8 | — | 0120-giac-3.js |
| outerParens | 9480 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9495 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9554 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9564 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9576 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9591 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9596 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9609 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9611 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9624 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9627 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9648 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9654 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9655 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9662 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9692 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9693 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9697 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9715 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9833 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9881 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10072 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10134 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10169 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10190 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11304 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11318 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11327 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11328 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11349 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11350 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11362 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11372 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11434 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11474 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11607 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11649 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11656 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11657 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11669 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11670 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11671 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11672 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11678 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11704 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11718 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11725 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11741 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11810 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11852 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11861 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11870 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11879 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11889 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11905 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11913 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11919 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11935 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11940 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11952 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11953 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11955 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11958 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11964 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11977 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11978 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11980 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11987 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12008 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12019 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12030 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12051 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12061 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12071 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12078 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12086 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12087 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12136 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12140 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12150 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12199 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12217 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12218 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12219 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12220 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12223 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12228 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12235 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12238 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12251 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12253 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12264 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12272 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12300 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12302 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12316 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12332 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12366 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12380 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12387 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12388 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12400 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12405 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12567 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12577 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12595 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12604 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12625 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12631 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12652 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12658 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12668 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12683 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12716 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12721 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12760 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12790 | 4 | — | 0150-a-line-of-the.js |
| layers | 12794 | 17 | — | 0150-a-line-of-the.js |
| panel | 12813 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12858 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12933 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12964 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12981 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13032 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13062 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13089 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13094 | 14 | — | 0160-examples.js |
| runStarter | 13108 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13118 | 1 | — | 0160-examples.js |
| useExample | 13260 | 4 | — | 0160-examples.js |
| openExamples | 13264 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13300 | 8 | — | 0170-catalogs.js |
| readCatalog | 13315 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13381 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13389 | 7 | — | 0170-catalogs.js |
| catName | 13437 | 1 | — | 0170-catalogs.js |
| openCatalog | 13607 | 67 | — | 0170-catalogs.js |
| localName | 13679 | 8 | — | 0170-catalogs.js |
| catalogRow | 13687 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13727 | 6 | — | 0170-catalogs.js |
| argSep | 13735 | 1 | — | 0170-catalogs.js |
| syntaxText | 13736 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13747 | 4 | — | 0170-catalogs.js |
| useItem | 13751 | 5 | — | 0170-catalogs.js |
| unitText | 13794 | 5 | — | 0170-catalogs.js |
| loadSugData | 13799 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13806 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13834 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13850 | 15 | — | 0170-catalogs.js |
| unitsIn | 13867 | 14 | — | 0170-catalogs.js |
| unitNote | 13881 | 1 | — | 0170-catalogs.js |
| conversionChips | 13921 | 13 | — | 0170-catalogs.js |
| nameChips | 13936 | 40 | — | 0170-catalogs.js |
| unitCategory | 13977 | 4 | — | 0170-catalogs.js |
| showSuggest | 13981 | 11 | — | 0170-catalogs.js |
| applySuggest | 13993 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14020 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14062 | 62 | — | 0170-catalogs.js |
| argContext | 14130 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14148 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14185 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14217 | 1 | — | 0180-plot.js |
| topParts | 14219 | 12 | — | 0180-plot.js |
| topEquals | 14232 | 9 | — | 0180-plot.js |
| polarText | 14242 | 1 | — | 0180-plot.js |
| lineItems | 14244 | 28 | — | 0180-plot.js |
| equal2dKey | 14276 | 1 | — | 0180-plot.js |
| equal2dFor | 14277 | 9 | — | 0180-plot.js |
| plotItems | 14286 | 7 | — | 0180-plot.js |
| itemDefines | 14296 | 1 | — | 0180-plot.js |
| boxKind | 14311 | 1 | — | 0180-plot.js |
| tRange | 14313 | 1 | — | 0180-plot.js |
| sampleCurve | 14315 | 28 | — | 0180-plot.js |
| marchCells | 14345 | 48 | — | 0180-plot.js |
| gridAxis | 14393 | 1 | — | 0180-plot.js |
| computeImplicit | 14395 | 50 | — | 0180-plot.js |
| implicitWindow | 14446 | 8 | — | 0180-plot.js |
| shownExpr | 14457 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14469 | 1 | — | 0190-sliders.js |
| fkLetters | 14472 | 4 | — | 0190-sliders.js |
| sliderLetters | 14476 | 10 | — | 0190-sliders.js |
| withSliders | 14487 | 4 | — | 0190-sliders.js |
| sliderOf | 14494 | 9 | — | 0190-sliders.js |
| sliderSet | 14503 | 5 | — | 0190-sliders.js |
| sliderValues | 14508 | 5 | — | 0190-sliders.js |
| sliderShown | 14513 | 1 | — | 0190-sliders.js |
| sliderBox | 14516 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14644 | 22 | — | 0190-sliders.js |
| sliderGif | 14668 | 39 | — | 0190-sliders.js |
| frameWithBand | 14708 | 12 | — | 0190-sliders.js |
| closedCurve | 14722 | 6 | — | 0190-sliders.js |
| selfCrossings | 14734 | 35 | — | 0190-sliders.js |
| crossesItself | 14769 | 40 | — | 0190-sliders.js |
| polarCover | 14818 | 42 | — | 0190-sliders.js |
| overlapShare | 14860 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14900 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14931 | 1 | — | 0190-sliders.js |
| curveValue | 14932 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14953 | 23 | — | 0190-sliders.js |
| computeCurves | 14976 | 12 | — | 0190-sliders.js |
| curvesBox | 14989 | 8 | — | 0190-sliders.js |
| drawCurves | 14997 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15017 | 10 | — | 0190-sliders.js |
| openPlot | 15027 | 213 | — | 0190-sliders.js |
| openPlotWith | 15248 | 30 | — | 0190-sliders.js |
| askEngine | 15283 | 4 | — | 0190-sliders.js |
| askNumber | 15292 | 4 | — | 0190-sliders.js |
| askText | 15298 | 1 | — | 0190-sliders.js |
| withoutC | 15302 | 8 | — | 0190-sliders.js |
| applyPending | 15311 | 45 | — | 0190-sliders.js |
| compute | 15356 | 98 | — | 0190-sliders.js |
| autoView | 15454 | 50 | — | 0190-sliders.js |
| ctlRoom | 15505 | 4 | — | 0190-sliders.js |
| withoutRoom | 15510 | 5 | — | 0190-sliders.js |
| gifRoom | 15516 | 5 | — | 0190-sliders.js |
| niceStep | 15521 | 6 | — | 0190-sliders.js |
| fmt | 15528 | 7 | — | 0190-sliders.js |
| gridValues | 15537 | 8 | — | 0190-sliders.js |
| viewOk | 15546 | 4 | — | 0190-sliders.js |
| draw | 15550 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15661 | 27 | — | 0190-sliders.js |
| shortValue | 15690 | 10 | — | 0190-sliders.js |
| zoom | 15700 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15731 | 134 | — | 0190-sliders.js |
| showPoint | 15865 | 22 | — | 0190-sliders.js |
| setItems | 15888 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15920 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15968 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15969 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15974 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15990 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15994 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15995 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16010 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16039 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16053 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16078 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16140 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16145 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16148 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16152 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16164 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16178 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16184 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16193 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16219 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16237 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16261 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16273 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16295 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16315 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16338 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16346 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16348 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16362 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16388 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16390 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16396 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16418 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16420 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16440 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16463 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16469 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16476 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16498 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16529 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16535 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16545 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16577 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16597 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16599 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16609 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16627 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16635 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16642 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16659 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16671 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16684 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16686 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16691 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16697 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16698 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16700 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16701 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16708 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16718 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16726 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16778 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16799 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16804 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16812 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16827 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16859 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16928 | 65 | — | 0230-area.js |
| syncAreaBox | 16994 | 8 | — | 0230-area.js |
| setAreaOpen | 17004 | 11 | — | 0230-area.js |
| revToggled | 17017 | 11 | — | 0230-area.js |
| revFailed | 17036 | 6 | — | 0230-area.js |
| revLit | 17042 | 1 | — | 0230-area.js |
| revTo3d | 17043 | 25 | — | 0230-area.js |
| revHint | 17070 | 13 | — | 0230-area.js |
| revReady | 17085 | 7 | — | 0230-area.js |
| buildShapes | 17096 | 27 | — | 0230-area.js |
| buildShapes2d | 17123 | 1 | — | 0230-area.js |
| drawShape2d | 17126 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17138 | 23 | — | 0230-area.js |
| areaG | 17161 | 1 | — | 0230-area.js |
| areaTyped | 17165 | 1 | — | 0230-area.js |
| areaPairChanged | 17166 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17238 | 16 | — | 0230-area.js |
| findCrossings | 17258 | 44 | — | 0230-area.js |
| crossingsOver | 17305 | 12 | — | 0230-area.js |
| short | 17318 | 1 | — | 0230-area.js |
| splitRoots | 17320 | 8 | — | 0230-area.js |
| computeArea | 17331 | 12 | — | 0230-area.js |
| areaNotDrawn | 17344 | 10 | — | 0230-area.js |
| areaKey | 17355 | 4 | — | 0230-area.js |
| showAreaMode | 17359 | 7 | — | 0230-area.js |
| setAreaMode | 17366 | 11 | — | 0230-area.js |
| revealArea | 17378 | 9 | — | 0230-area.js |
| computeAreaOnly | 17388 | 95 | — | 0230-area.js |
| seriesY | 17485 | 11 | — | 0230-area.js |
| drawArea | 17496 | 88 | — | 0230-area.js |
| fmtK | 17585 | 5 | — | 0230-area.js |
| revState | 17591 | 4 | — | 0230-area.js |
| revUndoable | 17595 | 12 | — | 0230-area.js |
| revRestore | 17607 | 7 | — | 0230-area.js |
| revOpen | 17615 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17634 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17635 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17637 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17642 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17654 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17657 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17670 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17685 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17734 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17741 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17748 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17759 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17782 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17803 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17817 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17827 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17831 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17886 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17888 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18034 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18061 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18152 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18298 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18330 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18343 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18359 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18360 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18362 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18374 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18387 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18394 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18398 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18409 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18615 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18632 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18798 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18816 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18819 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18843 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18863 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18870 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18895 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18908 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18974 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19087 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19122 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19135 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19165 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19187 | 1 | — | 0260-volume.js |
| shapeTo3d | 19189 | 7 | — | 0260-volume.js |
| buildVolume3d | 19196 | 146 | — | 0260-volume.js |
| volumeAuto | 19344 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19356 | 7 | — | 0260-volume.js |
| drawSphere | 19365 | 26 | — | 0260-volume.js |
| clearVolume | 19392 | 8 | — | 0260-volume.js |
| setVolumeShade | 19402 | 15 | — | 0260-volume.js |
| solidNow | 19425 | 7 | — | 0260-volume.js |
| showSolidValues | 19432 | 17 | — | 0260-volume.js |
| solidRefresh | 19450 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19455 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19462 | 30 | — | 0260-volume.js |
| volumeSetup | 19493 | 10 | — | 0260-volume.js |
| realRegion | 19513 | 10 | — | 0260-volume.js |
| findRealRegion | 19523 | 58 | — | 0260-volume.js |
| signChanges | 19582 | 9 | — | 0260-volume.js |
| polar | 19591 | 1 | — | 0260-volume.js |
| regionExpr | 19594 | 6 | — | 0260-volume.js |
| regionNumeric | 19602 | 10 | — | 0260-volume.js |
| regionDigits | 19613 | 1 | — | 0260-volume.js |
| regionExact | 19619 | 1 | — | 0260-volume.js |
| regionIntegral | 19622 | 8 | — | 0260-volume.js |
| aboutValue | 19631 | 1 | — | 0260-volume.js |
| computeVolume | 19634 | 32 | — | 0260-volume.js |
| encOffer | 19669 | 9 | — | 0260-volume.js |
| computeSurface | 19680 | 71 | — | 0260-volume.js |
| encD | 19774 | 1 | — | 0260-volume.js |
| encGrid | 19776 | 5 | — | 0260-volume.js |
| encParts | 19782 | 22 | — | 0260-volume.js |
| encEdge | 19806 | 14 | — | 0260-volume.js |
| nearSimples | 19821 | 12 | — | 0260-volume.js |
| nearSimple | 19833 | 1 | — | 0260-volume.js |
| shiftSq | 19835 | 1 | — | 0260-volume.js |
| encValues | 19837 | 1 | — | 0260-volume.js |
| encRound | 19839 | 39 | — | 0260-volume.js |
| encRect | 19880 | 33 | — | 0260-volume.js |
| encSum | 19915 | 28 | — | 0260-volume.js |
| encNumeric | 19945 | 6 | — | 0260-volume.js |
| encText | 19952 | 12 | — | 0260-volume.js |
| encExpr | 19966 | 13 | — | 0260-volume.js |
| encIntegral | 19981 | 20 | — | 0260-volume.js |
| encRegion | 20004 | 34 | — | 0260-volume.js |
| computeEnclosed | 20039 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20129 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20130 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20143 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20155 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20176 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20178 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20278 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20351 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20368 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20368 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20370 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20378 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20393 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20401 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20407 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20442 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20452 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20464 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20548 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20554 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20563 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20642 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20644 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20653 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20678 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20709 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20775 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20795 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20808 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20820 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20826 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20884 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20885 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20885 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20888 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20889 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20926 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20940 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20941 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20947 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20971 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20980 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21015 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21022 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21025 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21032 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21050 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21057 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21085 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21091 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21092 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21282 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21295 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21345 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21353 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21369 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21403 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21421 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21422 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21429 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21435 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21447 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21452 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21467 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21486 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21507 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21557 | 10 | — | 0290-3d-plot-1.js |
| labText | 21568 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21571 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21572 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21583 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21598 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21603 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21622 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21637 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21666 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21668 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21670 | 1 | — | 0290-3d-plot-1.js |
| digits | 21672 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21682 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21686 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21693 | 29 | — | 0290-3d-plot-1.js |
| digText | 21723 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21732 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21734 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21736 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21740 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21752 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21832 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21841 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21857 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21864 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22037 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22064 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22093 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22114 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22126 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22139 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22152 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22210 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22213 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22242 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22320 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22351 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22392 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22437 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22444 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22450 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22459 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22464 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22470 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22471 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22472 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22476 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22477 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22478 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22486 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22538 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22562 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22619 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22649 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22682 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22706 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22713 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22772 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22779 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22990 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23009 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23052 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23055 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23056 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23058 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23062 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23068 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23183 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23232 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23252 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23387 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23400 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23457 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23578 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23743 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23786 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23987 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24008 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24010 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24021 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24040 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24071 | 1 | — | 0310-3d-plot-3.js |
| pp | 24073 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24076 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24083 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24093 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24100 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24138 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24178 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24186 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24193 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24223 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24225 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24232 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24249 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24263 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24338 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24453 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24523 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24552 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24605 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24630 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24689 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24701 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24953 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24957 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25744 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25757 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25778 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25809 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26029 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26030 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26032 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26041 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26042 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26044 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26047 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26048 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26054 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26065 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26066 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26079 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26112 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26126 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26146 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26169 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26193 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26213 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26230 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26235 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26241 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26255 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26256 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26273 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26299 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26313 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26337 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26350 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26377 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26921 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26927 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26931 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26932 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26933 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26939 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26958 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27016 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27020 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27026 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27034 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27047 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27252 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27309 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27312 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27315 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27316 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27317 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27343 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27350 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27362 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27371 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27391 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27414 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27420 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27424 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27443 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27481 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27525 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27559 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27561 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27562 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27568 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27570 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27582 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27595 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27607 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27618 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27637 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27650 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27672 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27679 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27691 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27696 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27741 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27769 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27784 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27832 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28080 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28105 | 14 | — | 0380-user-definitions.js |
| noteNames | 28120 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28139 | 8 | — | 0380-user-definitions.js |
| noArgument | 28148 | 1 | — | 0380-user-definitions.js |
| savedForm | 28150 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28155 | 30 | — | 0380-user-definitions.js |
| renameDef | 28189 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28200 | 5 | — | 0380-user-definitions.js |
| defsNow | 28238 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28244 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28260 | 1 | — | 0380-user-definitions.js |
| openDefs | 28261 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28416 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28424 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28443 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28471 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28481 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28482 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28491 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28502 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28512 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28556 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28577 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28589 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28602 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28615 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28616 | 28 | — | 0400-history-search-selection.js |
| selKey | 28649 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28650 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28674 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28699 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28707 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28736 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28743 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28757 | 15 | — | 0400-history-search-selection.js |
| selMore | 28772 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28845 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28850 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28862 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28863 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28879 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28888 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28918 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28932 | 7 | — | 0410-memory-keys.js |
| showMemory | 28939 | 12 | — | 0410-memory-keys.js |
| memOp | 28957 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28977 | 1 | — | 0410-memory-keys.js |
| memRecall | 28986 | 3 | — | 0410-memory-keys.js |
| memAdd | 28991 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29062 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29073 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29087 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29104 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29109 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29126 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29136 | 5 | — | 0420-what-is-new.js |
| CARDS | 29143 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29152 | 5 | — | 0420-what-is-new.js |
| closeNews | 29159 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29160 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29204 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29227 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29228 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29231 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29242 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29244 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29272 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29278 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29286 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29291 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29300 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29350 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29352 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29368 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29378 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29388 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29396 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29398 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29419 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29441 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29459 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29468 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29485 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29488 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29494 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29503 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29513 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29524 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29549 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29553 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29560 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29581 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29582 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29596 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29602 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29608 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29623 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29727 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29734 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29762 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29768 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29777 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29784 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29791 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29797 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29802 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29807 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29808 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29809 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29818 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29823 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29834 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29841 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29865 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29868 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29885 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29916 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29926 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29931 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29934 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29937 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29941 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29952 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29971 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30193 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30210 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30212 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30220 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30224 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30231 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30240 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30247 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30254 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30277 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30278 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30282 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30294 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30308 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30370 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30403 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30490 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30503 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30540 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30542 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30544 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30547 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30554 | 1 | — | 0440-everyday-calculations.js |
| grown | 30557 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30559 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30638 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30640 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30679 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30686 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30688 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30689 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30691 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30698 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30705 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30708 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30710 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30723 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30727 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30728 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30732 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30791 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30801 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30811 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30909 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30983 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31032 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31109 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31153 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31163 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31223 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31230 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31232 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31252 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31253 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31254 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31256 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31259 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31260 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31306 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31321 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31325 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31331 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31337 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31384 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31400 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31402 | 5 | — | 0460-statistics-1.js |
| statNum | 31408 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31423 | 5 | — | 0460-statistics-1.js |
| statVal | 31432 | 4 | — | 0460-statistics-1.js |
| statPlain | 31444 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31455 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31467 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31479 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31492 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31499 | 4 | — | 0460-statistics-1.js |
| statMedian | 31509 | 1 | — | 0460-statistics-1.js |
| statSum | 31513 | 5 | — | 0460-statistics-1.js |
| statOne | 31519 | 17 | — | 0460-statistics-1.js |
| allSame | 31539 | 1 | — | 0460-statistics-1.js |
| statLine | 31542 | 17 | — | 0460-statistics-1.js |
| statR2 | 31561 | 10 | — | 0460-statistics-1.js |
| statModels | 31572 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31689 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31703 | 1 | — | 0460-statistics-1.js |
| notePut | 31704 | 1 | — | 0460-statistics-1.js |
| noteSum | 31705 | 1 | — | 0460-statistics-1.js |
| cellPut | 31708 | 1 | — | 0460-statistics-1.js |
| cellSum | 31709 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31710 | 21 | — | 0460-statistics-1.js |
| slipKey | 31759 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31761 | 155 | — | 0460-statistics-1.js |
| importDecode | 31933 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31951 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31972 | 7 | — | 0460-statistics-1.js |
| importParse | 31980 | 33 | — | 0460-statistics-1.js |
| importFailText | 32013 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32027 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32042 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32118 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32142 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32148 | 2 | — | 0460-statistics-1.js |
| noteWord | 32152 | 1 | — | 0460-statistics-1.js |
| noteUses | 32154 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32168 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32858 | 9 | — | 0470-statistics-2.js |
| DISTS | 32868 | 7 | — | 0470-statistics-2.js |
| distCheck | 32877 | 7 | — | 0470-statistics-2.js |
| distPdf | 32885 | 14 | — | 0470-statistics-2.js |
| distMoments | 32920 | 7 | — | 0470-statistics-2.js |
| distRange | 32927 | 8 | — | 0470-statistics-2.js |
| distExpr | 32941 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32956 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32976 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33019 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33047 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33063 | 8 | — | 0470-statistics-2.js |
| tickNum | 33071 | 1 | — | 0470-statistics-2.js |
| binStep | 33075 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33086 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33088 | 1 | — | 0470-statistics-2.js |
| statsNow | 33094 | 1 | — | 0470-statistics-2.js |
| statsWith | 33101 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33113 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33136 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33150 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33904 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33910 | 5 | — | 0470-statistics-2.js |
| unitKind | 33928 | 1 | — | 0470-statistics-2.js |
| convUnits | 33931 | 1 | — | 0470-statistics-2.js |
| unitShort | 33933 | 1 | — | 0470-statistics-2.js |
| unitName | 33935 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33937 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33938 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33940 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33942 | 4 | — | 0470-statistics-2.js |
| plainText | 33952 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33954 | 6 | — | 0470-statistics-2.js |
| currencySign | 33961 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33968 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33974 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33976 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33979 | 1 | — | 0470-statistics-2.js |
| unitParts | 33981 | 13 | — | 0470-statistics-2.js |
| unitWords | 33995 | 1 | — | 0470-statistics-2.js |
| unitFind | 33997 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34019 | 33 | — | 0470-statistics-2.js |
| openConverter | 34054 | 5 | — | 0470-statistics-2.js |
| convertPane | 34066 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34073 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34535 | 6 | — | 0480-tools-1.js |
| toolTexts | 34546 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34559 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34568 | 4 | — | 0480-tools-1.js |
| toolMoment | 34577 | 1 | — | 0480-tools-1.js |
| toolCopy | 34578 | 1 | — | 0480-tools-1.js |
| toolKeep | 34579 | 1 | — | 0480-tools-1.js |
| toolMemo | 34581 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34582 | 1 | — | 0480-tools-1.js |
| itApi | 34583 | 8 | — | 0480-tools-1.js |
| loadCAD | 34592 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34598 | 4 | — | 0480-tools-1.js |
| cadApi | 34602 | 12 | — | 0480-tools-1.js |
| openCAD | 34614 | 4 | — | 0480-tools-1.js |
| pickCad | 34620 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34645 | 8 | — | 0480-tools-1.js |
| cadArrived | 34653 | 26 | — | 0480-tools-1.js |
| loadAR | 34680 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34683 | 4 | — | 0480-tools-1.js |
| arApi | 34689 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34696 | 3 | — | 0480-tools-1.js |
| loadTech | 34702 | 4 | — | 0480-tools-1.js |
| jsonOf | 34706 | 1 | — | 0480-tools-1.js |
| techApi | 34707 | 23 | — | 0480-tools-1.js |
| openTech | 34730 | 3 | — | 0480-tools-1.js |
| openToolLine | 34734 | 1 | — | 0480-tools-1.js |
| itKindOf | 34739 | 17 | — | 0480-tools-1.js |
| itWork | 34756 | 4 | — | 0480-tools-1.js |
| itPreview | 34761 | 8 | — | 0480-tools-1.js |
| itCommit | 34770 | 13 | — | 0480-tools-1.js |
| updateItBand | 34786 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34802 | 3 | — | 0480-tools-1.js |
| useTool | 34805 | 12 | — | 0480-tools-1.js |
| toolRow | 34817 | 5 | — | 0480-tools-1.js |
| openTools | 34823 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34891 | 2 | — | 0480-tools-1.js |
| PV | 34894 | 23 | — | 0480-tools-1.js |
| PHYS | 34919 | 146 | — | 0480-tools-1.js |
| typedSig | 35067 | 8 | — | 0480-tools-1.js |
| sigRound | 35079 | 17 | — | 0480-tools-1.js |
| unitShow | 35097 | 1 | — | 0480-tools-1.js |
| supNum | 35098 | 1 | — | 0480-tools-1.js |
| unitDim | 35101 | 8 | — | 0480-tools-1.js |
| closedExpr | 35112 | 1 | — | 0480-tools-1.js |
| physValue | 35113 | 16 | — | 0480-tools-1.js |
| physParse | 35130 | 6 | — | 0480-tools-1.js |
| physAsk | 35149 | 1 | — | 0480-tools-1.js |
| physGate | 35151 | 21 | — | 0480-tools-1.js |
| physSolve | 35172 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35224 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35421 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35422 | 1 | — | 0480-tools-1.js |
| prRng | 35425 | 5 | — | 0480-tools-1.js |
| prGcd | 35430 | 1 | — | 0480-tools-1.js |
| prQ | 35431 | 1 | — | 0480-tools-1.js |
| prQtext | 35432 | 1 | — | 0480-tools-1.js |
| prPoly | 35435 | 9 | — | 0480-tools-1.js |
| prMake | 35445 | 75 | — | 0480-tools-1.js |
| prSteps | 35521 | 1 | — | 0480-tools-1.js |
| prAsk | 35522 | 6 | — | 0480-tools-1.js |
| prAnswer | 35529 | 8 | — | 0480-tools-1.js |
| prParts | 35538 | 7 | — | 0480-tools-1.js |
| prJudge | 35546 | 23 | — | 0480-tools-1.js |
| prHint | 35570 | 11 | — | 0480-tools-1.js |
| prRedo | 35581 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35582 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35583 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35587 | 2 | — | 0480-tools-1.js |
| prIsIT | 35589 | 1 | — | 0480-tools-1.js |
| prSub | 35590 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35591 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35592 | 76 | — | 0480-tools-1.js |
| prAskIT | 35668 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35694 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35706 | 18 | — | 0480-tools-1.js |
| prHintIT | 35725 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35753 | 32 | — | 0480-tools-1.js |
| itGoName | 35901 | 6 | — | 0490-tools-2.js |
| itGo | 35907 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35912 | 23 | — | 0490-tools-2.js |
| openITIndex | 35935 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35949 | 13 | — | 0490-tools-2.js |
| prPrint | 35962 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35972 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36082 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36166 | 1 | — | 0490-tools-2.js |
| cardOf | 36175 | 1 | — | 0490-tools-2.js |
| levelName | 36176 | 1 | — | 0490-tools-2.js |
| openLearn | 36177 | 31 | — | 0490-tools-2.js |
| cardGraph | 36209 | 37 | — | 0490-tools-2.js |
| cardExample | 36250 | 18 | — | 0490-tools-2.js |
| cardSection | 36268 | 1 | — | 0490-tools-2.js |
| symLearned | 36285 | 1 | — | 0490-tools-2.js |
| symDictInto | 36286 | 25 | — | 0490-tools-2.js |
| symExample | 36315 | 7 | — | 0490-tools-2.js |
| symSlider | 36323 | 28 | — | 0490-tools-2.js |
| openSymCard | 36352 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36379 | 33 | — | 0490-tools-2.js |
| openCard | 36413 | 35 | — | 0490-tools-2.js |
| autoArgs | 36449 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36450 | 27 | — | 0490-tools-2.js |
| keyWhere | 36481 | 8 | — | 0490-tools-2.js |
| howShown | 36489 | 1 | — | 0490-tools-2.js |
| howGo | 36490 | 1 | — | 0490-tools-2.js |
| howRow | 36491 | 9 | — | 0490-tools-2.js |
| cardForLine | 36501 | 24 | — | 0490-tools-2.js |
| cardKeys | 36526 | 1 | — | 0490-tools-2.js |
| cardHow | 36531 | 7 | — | 0490-tools-2.js |
| lsE | 36539 | 1 | — | 0490-tools-2.js |
| lsS | 36540 | 1 | — | 0490-tools-2.js |
| ownText | 36542 | 1 | — | 0490-tools-2.js |
| lessonFill | 36553 | 10 | — | 0490-tools-2.js |
| prHow | 36565 | 1 | — | 0490-tools-2.js |
| unitSheet | 36568 | 10 | — | 0490-tools-2.js |
| newestLine | 36581 | 1 | — | 0490-tools-2.js |
| openToolId | 36582 | 1 | — | 0490-tools-2.js |
| open3dTry | 36591 | 7 | — | 0490-tools-2.js |
| needLine | 36598 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36599 | 36 | — | 0490-tools-2.js |
| openAppCard | 36635 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36654 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36659 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36667 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36679 | 8 | — | 0500-lists.js |
| openLists | 36687 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36711 | 2 | — | 0510-result-actions.js |
| copyActs | 36713 | 1 | — | 0510-result-actions.js |
| valueSheet | 36714 | 6 | — | 0510-result-actions.js |
| resultSheet | 36728 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36741 | 7 | — | 0510-result-actions.js |
| keepResult | 36756 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36766 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36942 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37150 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37192 | 1 | — | 0520-settings.js |
| updateChips | 37193 | 12 | — | 0520-settings.js |
| fitBar | 37213 | 6 | — | 0520-settings.js |
| fitEntry | 37238 | 28 | — | 0520-settings.js |
| fieldInSight | 37268 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37278 | 10 | — | 0520-settings.js |
| precisionOther | 37289 | 6 | — | 0520-settings.js |
| cycle | 37295 | 7 | — | 0520-settings.js |
| quickNow | 37306 | 1 | — | 0520-settings.js |
| quickSheet | 37307 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37329 | 6 | — | 0520-settings.js |
| saveSettings | 37340 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37358 | 5 | — | 0530-about.js |
| shareApp | 37364 | 6 | — | 0530-about.js |
| sendFeedback | 37372 | 9 | — | 0530-about.js |
| openAbout | 37381 | 53 | — | 0530-about.js |
| loadLicenses | 37435 | 10 | — | 0530-about.js |
| openLicenses | 37445 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37474 | 1 | — | 0540-pro.js |
| proPrompt | 37480 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37517 | 5 | — | 0540-pro.js |
| openTerms | 37525 | 1 | — | 0540-pro.js |
| cautionLine | 37531 | 4 | — | 0540-pro.js |
| joinSentences | 37536 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37541 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37553 | 1 | — | 0540-pro.js |
| PRO_LINE | 37555 | 24 | — | 0540-pro.js |
| PRO_INFO | 37580 | 32 | — | 0540-pro.js |
| proFeatures | 37616 | 7 | — | 0540-pro.js |
| proIco | 37646 | 6 | — | 0540-pro.js |
| freeFeatures | 37653 | 6 | — | 0540-pro.js |
| openPro | 37659 | 7 | — | 0540-pro.js |
| proStrip | 37670 | 18 | — | 0540-pro.js |
| fillPro | 37688 | 78 | — | 0540-pro.js |
| buyPro | 37766 | 4 | — | 0540-pro.js |
| restorePro | 37770 | 5 | — | 0540-pro.js |
| proChanged | 37776 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37792 | 30 | — | 0550-export.js |
| plainNumber | 37827 | 4 | — | 0550-export.js |
| clearHistImport | 37839 | 4 | histImport | 0550-export.js |
| importHistory | 37843 | 6 | histImport | 0550-export.js |
| csvContext | 37864 | 6 | — | 0550-export.js |
| readContext | 37870 | 13 | — | 0550-export.js |
| mapSnapshot | 37883 | 1 | — | 0550-export.js |
| fitFormOk | 37888 | 1 | — | 0550-export.js |
| histArith | 37889 | 1 | — | 0550-export.js |
| histValueOk | 37890 | 1 | — | 0550-export.js |
| saysExact | 37893 | 1 | — | 0550-export.js |
| keptValueOk | 37894 | 1 | — | 0550-export.js |
| histDec | 37902 | 1 | — | 0550-export.js |
| histKindCell | 37910 | 1 | — | 0550-export.js |
| histValueCell | 37918 | 1 | — | 0550-export.js |
| histSolFits | 37921 | 9 | — | 0550-export.js |
| histValueFits | 37933 | 21 | — | 0550-export.js |
| histToolFromFile | 37958 | 15 | — | 0550-export.js |
| exprForm | 37977 | 1 | — | 0550-export.js |
| histKeyExpr | 37978 | 1 | — | 0550-export.js |
| histFromComma | 37980 | 7 | — | 0550-export.js |
| histFromFile | 37991 | 6 | — | 0550-export.js |
| histExprFromFile | 38000 | 4 | — | 0550-export.js |
| histMinute | 38006 | 1 | — | 0550-export.js |
| histFileSame | 38019 | 23 | — | 0550-export.js |
| histAnswerKey | 38045 | 6 | — | 0550-export.js |
| histSameLine | 38054 | 2 | — | 0550-export.js |
| renumberRead | 38060 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38075 | 6 | — | 0550-export.js |
| parseHistoryFile | 38082 | 98 | — | 0550-export.js |
| histCsvKey | 38205 | 1 | — | 0550-export.js |
| readHistoryFile | 38214 | 85 | histPinned | 0550-export.js |
| historyFileText | 38303 | 1 | — | 0550-export.js |
| exportHistory | 38306 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38330 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38335 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38343 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38353 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38359 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38368 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38386 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38416 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38439 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38451 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38462 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38500 | 7 | — | 0570-back-pause.js |
| resetKeys | 38511 | 5 | — | 0570-back-pause.js |
| resetSheet | 38516 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38541 | 12 | — | 0570-back-pause.js |
| undoReady | 38555 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38559 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38561 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38564 | 7 | — | 0570-back-pause.js |
| resetAll | 38571 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38601 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38610 | 23 | — | 0570-back-pause.js |
| defsOf | 38633 | 1 | — | 0570-back-pause.js |
| namesGone | 38635 | 10 | — | 0570-back-pause.js |
| putBackLater | 38648 | 7 | — | 0570-back-pause.js |
| lostSheet | 38657 | 10 | — | 0570-back-pause.js |
| resetUndo | 38667 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38728 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38737 | 4 | — | 0570-back-pause.js |
| plainObj | 38741 | 1 | — | 0570-back-pause.js |
| keptInner | 38743 | 1 | — | 0570-back-pause.js |
| nameOk | 38745 | 1 | — | 0570-back-pause.js |
| textOk | 38746 | 1 | — | 0570-back-pause.js |
| defVarOk | 38747 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38748 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38751 | 2 | — | 0570-back-pause.js |
| backupValue | 38754 | 57 | — | 0570-back-pause.js |
| backupCheck | 38814 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38863 | 4 | — | 0570-back-pause.js |
| utf8Size | 38888 | 10 | — | 0570-back-pause.js |
| megabytes | 38898 | 1 | — | 0570-back-pause.js |
| groupedInt | 38899 | 1 | — | 0570-back-pause.js |
| backupOver | 38901 | 35 | — | 0570-back-pause.js |
| backupData | 38937 | 24 | — | 0570-back-pause.js |
| backupExport | 38961 | 31 | — | 0570-back-pause.js |
| backupSaved | 38993 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39007 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39025 | 13 | — | 0570-back-pause.js |
| backupArrived | 39039 | 7 | — | 0570-back-pause.js |
| backupSheet | 39047 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39077 | 1 | — | 0570-back-pause.js |
| defineEach | 39079 | 13 | — | 0570-back-pause.js |
| backupApply | 39092 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39143 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39144 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39177 | 3 | — | 0580-boot.js |
| activeSkin | 39180 | 1 | — | 0580-boot.js |
| skinFace | 39182 | 6 | — | 0580-boot.js |
| openSettingAt | 39189 | 8 | — | 0580-boot.js |
| openThemes | 39198 | 5 | — | 0580-boot.js |
| closeSkinTip | 39208 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39209 | 21 | skinTip | 0580-boot.js |
| tellBars | 39233 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39243 | 7 | — | 0580-boot.js |
| addKeyHint | 39251 | 4 | — | 0580-boot.js |
| syncKeyHints | 39255 | 6 | — | 0580-boot.js |
| fitKeyHints | 39263 | 13 | — | 0580-boot.js |
| applyTheme | 39277 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39308 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39333 | 19 | — | 0580-boot.js |
| chooseLanguage | 39355 | 5 | — | 0580-boot.js |
| langAutoLabel | 39361 | 5 | — | 0580-boot.js |
| langAutoNote | 39366 | 1 | — | 0580-boot.js |
| setLanguage | 39367 | 27 | — | 0580-boot.js |
| laterScript | 39423 | 23 | — | 0580-boot.js |
| holdTaps | 39448 | 18 | — | 0580-boot.js |
| readKatex | 39467 | 19 | — | 0580-boot.js |
| afterStart | 39487 | 1 | — | 0580-boot.js |
| boot | 39488 | 34 | — | 0580-boot.js |
| startEngine | 39524 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39526 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39571 | 7 | — | 0580-boot.js |
