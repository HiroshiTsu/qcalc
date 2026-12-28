# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,574、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24931 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33124 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32142 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26351 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5892 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34047 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24675 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27806 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29945 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15001 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36913 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18383 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27021 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23760 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9879 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21066 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35197 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22753 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21838 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18606 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12403 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23552 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31735 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28235 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19170 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34892 | 146 | tools | 0480-tools-1.js |
| revShells | 17862 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18126 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5188 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15705 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12573 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11621 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28416 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8987 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28529 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32014 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 60 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13741 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39113 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5814 | 4 | 2 | commit, commitWork |
| stopping | 5814 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39178 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3698 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5814 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13062 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13741 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37807 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38421 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29361 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37319 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3698 | 2 | 1 | exprChanged |
| busyTimer | 5814 | 2 | 1 | commitWork |
| flashTimer | 6185 | 2 | 1 | flashRecorded |
| iRad | 16116 | 2 | 1 | computeCurveSolid |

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
| noteField | 3705 | 9 | — | 0090-elements-2.js |
| stepField | 3714 | 13 | — | 0090-elements-2.js |
| syncTyping | 3750 | 1 | — | 0090-elements-2.js |
| exprChanged | 3751 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3772 | 1 | — | 0090-elements-2.js |
| asRead | 3773 | 1 | — | 0090-elements-2.js |
| treeProblem | 3781 | 28 | — | 0090-elements-2.js |
| isOpen | 3810 | 1 | — | 0090-elements-2.js |
| updateMathView | 3814 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3847 | 9 | — | 0090-elements-2.js |
| mathMarks | 3859 | 9 | — | 0090-elements-2.js |
| naturalSource | 3874 | 8 | — | 0090-elements-2.js |
| revealAt | 3882 | 10 | — | 0090-elements-2.js |
| revealIn | 3893 | 5 | — | 0090-elements-2.js |
| inputNotes | 3944 | 72 | — | 0090-elements-2.js |
| withNotes | 4018 | 10 | — | 0090-elements-2.js |
| previewFor | 4030 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4055 | 9 | — | 0090-elements-2.js |
| previewRefs | 4067 | 9 | — | 0090-elements-2.js |
| stopPreview | 4078 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4079 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4118 | 17 | — | 0090-elements-2.js |
| resultOf | 4137 | 1 | — | 0090-elements-2.js |
| shownText | 4138 | 6 | — | 0090-elements-2.js |
| displayResult | 4144 | 7 | — | 0090-elements-2.js |
| typedAgain | 4155 | 5 | — | 0090-elements-2.js |
| copyResultText | 4160 | 5 | — | 0090-elements-2.js |
| latexOf | 4168 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4202 | 20 | — | 0090-elements-2.js |
| ungroupText | 4224 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4230 | 4 | — | 0090-elements-2.js |
| resultText | 4234 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4245 | 40 | — | 0090-elements-2.js |
| supText | 4298 | 1 | — | 0090-elements-2.js |
| topApprox | 4300 | 13 | — | 0090-elements-2.js |
| answerWords | 4316 | 6 | — | 0090-elements-2.js |
| resultLines | 4323 | 7 | — | 0090-elements-2.js |
| hasUnits | 4331 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4339 | 7 | — | 0090-elements-2.js |
| numberNodes | 4349 | 41 | — | 0090-elements-2.js |
| plainInto | 4391 | 14 | — | 0090-elements-2.js |
| groupText | 4411 | 14 | — | 0090-elements-2.js |
| mathWords | 4429 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4493 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4524 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4561 | 7 | — | 0090-elements-2.js |
| showResult | 4568 | 20 | — | 0090-elements-2.js |
| showReply | 4588 | 1 | — | 0090-elements-2.js |
| fitLines | 4591 | 34 | — | 0090-elements-2.js |
| isMathWord | 4628 | 1 | — | 0090-elements-2.js |
| mathResult | 4631 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4845 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4846 | 6 | — | 0090-elements-2.js |
| argName | 4932 | 8 | — | 0090-elements-2.js |
| argNames | 4940 | 1 | — | 0090-elements-2.js |
| kindText | 4941 | 7 | — | 0090-elements-2.js |
| localMessage | 4950 | 16 | — | 0090-elements-2.js |
| sayable | 4974 | 1 | — | 0090-elements-2.js |
| POLE | 4975 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4976 | 1 | — | 0090-elements-2.js |
| typedCall | 4978 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4982 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4993 | 1 | — | 0100-giac-1.js |
| casKind | 4997 | 4 | — | 0100-giac-1.js |
| lateReply | 5001 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5003 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5016 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5017 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5027 | 7 | — | 0100-giac-1.js |
| casHint | 5035 | 13 | — | 0100-giac-1.js |
| casLoad | 5051 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5055 | 9 | — | 0100-giac-1.js |
| casFailText | 5066 | 1 | — | 0100-giac-1.js |
| casPlain | 5073 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5074 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5079 | 6 | — | 0100-giac-1.js |
| casChecks | 5088 | 1 | — | 0100-giac-1.js |
| casSame | 5089 | 1 | — | 0100-giac-1.js |
| casClose | 5089 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5090 | 1 | — | 0100-giac-1.js |
| casCheck | 5090 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5097 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5127 | 21 | — | 0100-giac-1.js |
| casAngled | 5153 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5159 | 16 | — | 0100-giac-1.js |
| casSigned | 5178 | 9 | — | 0100-giac-1.js |
| casTry | 5188 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5336 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5359 | 65 | — | 0100-giac-1.js |
| whyNone | 5425 | 6 | — | 0100-giac-1.js |
| topArgs | 5432 | 10 | — | 0100-giac-1.js |
| orderNote | 5444 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5447 | 1 | — | 0100-giac-1.js |
| engineForm | 5448 | 1 | — | 0100-giac-1.js |
| exactAgain | 5459 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5470 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5508 | 15 | — | 0100-giac-1.js |
| quantityName | 5523 | 1 | — | 0100-giac-1.js |
| dimText | 5525 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5537 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5547 | 11 | — | 0100-giac-1.js |
| targetOf | 5559 | 19 | — | 0100-giac-1.js |
| dimSum | 5579 | 1 | — | 0100-giac-1.js |
| powersOf | 5580 | 1 | — | 0100-giac-1.js |
| sourceOf | 5582 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5601 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5602 | 1 | — | 0100-giac-1.js |
| otherKind | 5603 | 1 | — | 0100-giac-1.js |
| nearKind | 5606 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5664 | 25 | — | 0100-giac-1.js |
| showPreview | 5697 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5709 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5710 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5711 | 39 | — | 0100-giac-1.js |
| inchHint | 5753 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5767 | 1 | — | 0100-giac-1.js |
| symbolNote | 5770 | 21 | — | 0100-giac-1.js |
| inNote | 5792 | 4 | — | 0100-giac-1.js |
| inchNote | 5796 | 10 | — | 0100-giac-1.js |
| cutMessage | 5807 | 6 | — | 0100-giac-1.js |
| STARTING | 5814 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5829 | 1 | — | 0100-giac-1.js |
| fieldStep | 5830 | 1 | — | 0100-giac-1.js |
| later | 5831 | 1 | — | 0100-giac-1.js |
| waits | 5832 | 1 | — | 0100-giac-1.js |
| commit | 5853 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5872 | 5 | — | 0100-giac-1.js |
| unanswered | 5879 | 7 | — | 0100-giac-1.js |
| exactCame | 5889 | 3 | — | 0100-giac-1.js |
| commitWork | 5892 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6177 | 1 | — | 0100-giac-1.js |
| keptStale | 6178 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6182 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6186 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6197 | 11 | — | 0100-giac-1.js |
| keepLine | 6208 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6249 | 20 | — | 0100-giac-1.js |
| releaseKept | 6271 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6303 | 1 | — | 0100-giac-1.js |
| keptCut | 6310 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6361 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6386 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6419 | 16 | — | 0100-giac-1.js |
| definitionKept | 6437 | 23 | — | 0100-giac-1.js |
| definitionMade | 6460 | 11 | — | 0100-giac-1.js |
| setInput | 6471 | 12 | — | 0100-giac-1.js |
| hasAns | 6489 | 1 | — | 0110-giac-2.js |
| ansResolved | 6490 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6511 | 7 | — | 0110-giac-2.js |
| announce | 6543 | 7 | — | 0110-giac-2.js |
| formBoxes | 6576 | 1 | — | 0110-giac-2.js |
| cfRow | 6578 | 1 | — | 0110-giac-2.js |
| cfCol | 6579 | 1 | — | 0110-giac-2.js |
| cfOp | 6580 | 1 | — | 0110-giac-2.js |
| cfBig | 6581 | 1 | — | 0110-giac-2.js |
| cfT | 6582 | 1 | — | 0110-giac-2.js |
| cfLbl | 6583 | 1 | — | 0110-giac-2.js |
| textWidth | 6683 | 1 | — | 0110-giac-2.js |
| cfTeX | 6685 | 1 | — | 0110-giac-2.js |
| renderTeX | 6686 | 4 | — | 0110-giac-2.js |
| scanBox | 6694 | 11 | — | 0110-giac-2.js |
| boxText | 6706 | 5 | — | 0110-giac-2.js |
| asUnknown | 6714 | 5 | — | 0110-giac-2.js |
| formUnknown | 6722 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6724 | 9 | — | 0110-giac-2.js |
| formVar | 6734 | 5 | — | 0110-giac-2.js |
| formValue | 6739 | 10 | — | 0110-giac-2.js |
| eqNames | 6750 | 4 | — | 0110-giac-2.js |
| countEq | 6754 | 1 | — | 0110-giac-2.js |
| formProblems | 6756 | 36 | — | 0110-giac-2.js |
| formMissing | 6793 | 9 | — | 0110-giac-2.js |
| openForm | 6803 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6926 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6988 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7012 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7062 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7066 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7101 | 7 | — | 0110-giac-2.js |
| showCellPos | 7108 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7113 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7142 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7152 | 1 | — | 0110-giac-2.js |
| buildEquations | 7153 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7187 | 2 | — | 0110-giac-2.js |
| removeEquation | 7189 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7200 | 6 | — | 0110-giac-2.js |
| eqSide | 7207 | 5 | — | 0110-giac-2.js |
| solveExpr | 7212 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7226 | 4 | — | 0110-giac-2.js |
| closeForm | 7230 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7242 | 4 | — | 0110-giac-2.js |
| focusBox | 7249 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7258 | 11 | — | 0110-giac-2.js |
| formEnter | 7272 | 17 | — | 0110-giac-2.js |
| formChanged | 7289 | 68 | — | 0110-giac-2.js |
| revealResult | 7361 | 14 | — | 0110-giac-2.js |
| formInsert | 7376 | 17 | — | 0110-giac-2.js |
| formCalculate | 7393 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7426 | 8 | — | 0110-giac-2.js |
| formRestore | 7434 | 8 | — | 0110-giac-2.js |
| formRemember | 7443 | 19 | — | 0110-giac-2.js |
| keepDraft | 7465 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7470 | 5 | — | 0110-giac-2.js |
| formStep | 7476 | 14 | — | 0110-giac-2.js |
| formClear | 7490 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7501 | 23 | — | 0110-giac-2.js |
| matrixCells | 7525 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7535 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7548 | 8 | — | 0110-giac-2.js |
| tableIn | 7565 | 18 | — | 0110-giac-2.js |
| splitRow | 7583 | 1 | — | 0110-giac-2.js |
| pasteValue | 7599 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7607 | 10 | — | 0110-giac-2.js |
| pastedValues | 7618 | 7 | — | 0110-giac-2.js |
| pastedCells | 7626 | 8 | — | 0110-giac-2.js |
| pasteText | 7636 | 6 | — | 0110-giac-2.js |
| clipApi | 7645 | 1 | — | 0110-giac-2.js |
| clipShow | 7648 | 4 | — | 0110-giac-2.js |
| clipLook | 7652 | 8 | — | 0110-giac-2.js |
| clipPaste | 7660 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7673 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7742 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7751 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7780 | 27 | — | 0110-giac-2.js |
| parseBlock | 7808 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7822 | 21 | — | 0110-giac-2.js |
| formPaste | 7843 | 28 | — | 0110-giac-2.js |
| splitTop | 7873 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7884 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7927 | 9 | — | 0110-giac-2.js |
| hasX | 7942 | 1 | — | 0110-giac-2.js |
| r6 | 7943 | 1 | — | 0110-giac-2.js |
| eqVars | 7944 | 4 | — | 0110-giac-2.js |
| formGraphable | 7948 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7968 | 12 | — | 0110-giac-2.js |
| around | 7980 | 1 | — | 0110-giac-2.js |
| pairText | 7982 | 1 | — | 0110-giac-2.js |
| formGraph | 7983 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8067 | 11 | — | 0120-giac-3.js |
| plotSystem | 8079 | 15 | — | 0120-giac-3.js |
| matrixRows | 8105 | 15 | — | 0120-giac-3.js |
| graphRoute | 8120 | 39 | — | 0120-giac-3.js |
| graphOf | 8159 | 23 | — | 0120-giac-3.js |
| graphLabel | 8183 | 2 | — | 0120-giac-3.js |
| plottable | 8190 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8199 | 1 | — | 0120-giac-3.js |
| beforeClose | 8201 | 4 | — | 0120-giac-3.js |
| selectBox | 8207 | 17 | — | 0120-giac-3.js |
| firstPart | 8226 | 1 | — | 0120-giac-3.js |
| referenceParts | 8240 | 1 | — | 0120-giac-3.js |
| referenceText | 8241 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8242 | 1 | — | 0120-giac-3.js |
| lineRefs | 8244 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8245 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8272 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8294 | 1 | — | 0120-giac-3.js |
| asValue | 8297 | 1 | — | 0120-giac-3.js |
| refsPut | 8299 | 23 | — | 0120-giac-3.js |
| putAns | 8328 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8339 | 1 | — | 0120-giac-3.js |
| isOwnName | 8350 | 1 | — | 0120-giac-3.js |
| ansApart | 8351 | 1 | — | 0120-giac-3.js |
| ansFixed | 8352 | 12 | — | 0120-giac-3.js |
| ansNot | 8364 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8378 | 1 | — | 0120-giac-3.js |
| hasConstant | 8411 | 4 | — | 0120-giac-3.js |
| rowValue | 8416 | 9 | — | 0120-giac-3.js |
| wrapValue | 8430 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8433 | 7 | — | 0120-giac-3.js |
| roundHowText | 8441 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8447 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8453 | 1 | — | 0120-giac-3.js |
| sureZeros | 8458 | 6 | — | 0120-giac-3.js |
| endsOf | 8465 | 4 | — | 0120-giac-3.js |
| farFrom | 8470 | 8 | — | 0120-giac-3.js |
| halfUlp | 8479 | 1 | — | 0120-giac-3.js |
| keptValue | 8487 | 11 | — | 0120-giac-3.js |
| applyUnc | 8500 | 1 | — | 0120-giac-3.js |
| settlePM | 8505 | 1 | — | 0120-giac-3.js |
| settleUnc | 8510 | 24 | — | 0120-giac-3.js |
| pmRight | 8551 | 1 | — | 0120-giac-3.js |
| lossKind | 8552 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8567 | 1 | — | 0120-giac-3.js |
| lossFound | 8571 | 18 | — | 0120-giac-3.js |
| settleLoss | 8591 | 35 | — | 0120-giac-3.js |
| lossPreview | 8628 | 6 | — | 0120-giac-3.js |
| decParts | 8636 | 1 | — | 0120-giac-3.js |
| sigDigits | 8638 | 1 | — | 0120-giac-3.js |
| roundSig | 8640 | 1 | — | 0120-giac-3.js |
| decAgree | 8642 | 1 | — | 0120-giac-3.js |
| curPrecision | 8644 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8648 | 1 | — | 0120-giac-3.js |
| ansBack | 8664 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8682 | 1 | — | 0120-giac-3.js |
| bigGet | 8688 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8691 | 1 | — | 0120-giac-3.js |
| bigTried | 8692 | 1 | — | 0120-giac-3.js |
| hpGet | 8693 | 1 | — | 0120-giac-3.js |
| selUnc | 8697 | 5 | — | 0120-giac-3.js |
| lineUsable | 8703 | 1 | — | 0120-giac-3.js |
| refApprox | 8705 | 7 | — | 0120-giac-3.js |
| refineRefs | 8716 | 36 | — | 0120-giac-3.js |
| askExact | 8762 | 8 | — | 0120-giac-3.js |
| askValue | 8770 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8786 | 23 | — | 0120-giac-3.js |
| knowSure | 8811 | 26 | — | 0120-giac-3.js |
| sureRefs | 8838 | 6 | — | 0120-giac-3.js |
| lineAgain | 8849 | 1 | — | 0120-giac-3.js |
| ungrouped | 8850 | 1 | — | 0120-giac-3.js |
| bigExact | 8851 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8892 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8904 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8910 | 4 | — | 0120-giac-3.js |
| insertResult | 8915 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8954 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8963 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8965 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8971 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8972 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8980 | 1 | — | 0120-giac-3.js |
| renderHistory | 8988 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9027 | 6 | — | 0120-giac-3.js |
| drawOlder | 9033 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9051 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9055 | 12 | — | 0120-giac-3.js |
| historyItem | 9068 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9131 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9157 | 16 | — | 0120-giac-3.js |
| oneItems | 9180 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9181 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9182 | 11 | — | 0120-giac-3.js |
| oneLines | 9193 | 14 | — | 0120-giac-3.js |
| edgeFade | 9209 | 6 | — | 0120-giac-3.js |
| fadeSel | 9219 | 1 | — | 0120-giac-3.js |
| fadesIn | 9220 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9233 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9246 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9277 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9329 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9330 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9338 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9373 | 1 | — | 0120-giac-3.js |
| historyMenu | 9374 | 93 | — | 0120-giac-3.js |
| functionOfX | 9469 | 8 | — | 0120-giac-3.js |
| outerParens | 9478 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9493 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9552 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9562 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9574 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9589 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9594 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9607 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9609 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9622 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9625 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9646 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9652 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9653 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9660 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9690 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9691 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9695 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9713 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9831 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9879 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10070 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10132 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10167 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10188 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11302 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11316 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11319 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11325 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11326 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11343 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11347 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11348 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11360 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11370 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11432 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11472 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11605 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11647 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11654 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11655 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11667 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11668 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11669 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11670 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11676 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11702 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11716 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11723 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11739 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11808 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11850 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11859 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11868 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11877 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11887 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11903 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11911 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11917 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11933 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11938 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11950 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11951 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11953 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11956 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11962 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11975 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11976 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11978 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11985 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12006 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12017 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12028 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12049 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12059 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12069 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12076 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12084 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12085 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12134 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12138 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12148 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12197 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12215 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12216 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12217 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12218 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12221 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12226 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12233 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12236 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12249 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12251 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12262 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12270 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12298 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12300 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12314 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12330 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12364 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12378 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12385 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12386 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12398 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12403 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12565 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12575 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12593 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12602 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12623 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12629 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12650 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12656 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12666 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12681 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12713 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12718 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12757 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12787 | 4 | — | 0150-a-line-of-the.js |
| layers | 12791 | 17 | — | 0150-a-line-of-the.js |
| panel | 12810 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12855 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12930 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12938 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12955 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13006 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13036 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13063 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13068 | 14 | — | 0160-examples.js |
| runStarter | 13082 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13092 | 1 | — | 0160-examples.js |
| useExample | 13234 | 4 | — | 0160-examples.js |
| openExamples | 13238 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13274 | 8 | — | 0170-catalogs.js |
| readCatalog | 13289 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13355 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13363 | 7 | — | 0170-catalogs.js |
| catName | 13411 | 1 | — | 0170-catalogs.js |
| openCatalog | 13581 | 67 | — | 0170-catalogs.js |
| localName | 13653 | 8 | — | 0170-catalogs.js |
| catalogRow | 13661 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13701 | 6 | — | 0170-catalogs.js |
| argSep | 13709 | 1 | — | 0170-catalogs.js |
| syntaxText | 13710 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13721 | 4 | — | 0170-catalogs.js |
| useItem | 13725 | 5 | — | 0170-catalogs.js |
| unitText | 13768 | 5 | — | 0170-catalogs.js |
| loadSugData | 13773 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13780 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13808 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13824 | 15 | — | 0170-catalogs.js |
| unitsIn | 13841 | 14 | — | 0170-catalogs.js |
| unitNote | 13855 | 1 | — | 0170-catalogs.js |
| conversionChips | 13895 | 13 | — | 0170-catalogs.js |
| nameChips | 13910 | 40 | — | 0170-catalogs.js |
| unitCategory | 13951 | 4 | — | 0170-catalogs.js |
| showSuggest | 13955 | 11 | — | 0170-catalogs.js |
| applySuggest | 13967 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13994 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14036 | 62 | — | 0170-catalogs.js |
| argContext | 14104 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14122 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14159 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14191 | 1 | — | 0180-plot.js |
| topParts | 14193 | 12 | — | 0180-plot.js |
| topEquals | 14206 | 9 | — | 0180-plot.js |
| polarText | 14216 | 1 | — | 0180-plot.js |
| lineItems | 14218 | 28 | — | 0180-plot.js |
| equal2dKey | 14250 | 1 | — | 0180-plot.js |
| equal2dFor | 14251 | 9 | — | 0180-plot.js |
| plotItems | 14260 | 7 | — | 0180-plot.js |
| itemDefines | 14270 | 1 | — | 0180-plot.js |
| boxKind | 14285 | 1 | — | 0180-plot.js |
| tRange | 14287 | 1 | — | 0180-plot.js |
| sampleCurve | 14289 | 28 | — | 0180-plot.js |
| marchCells | 14319 | 48 | — | 0180-plot.js |
| gridAxis | 14367 | 1 | — | 0180-plot.js |
| computeImplicit | 14369 | 50 | — | 0180-plot.js |
| implicitWindow | 14420 | 8 | — | 0180-plot.js |
| shownExpr | 14431 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14443 | 1 | — | 0190-sliders.js |
| fkLetters | 14446 | 4 | — | 0190-sliders.js |
| sliderLetters | 14450 | 10 | — | 0190-sliders.js |
| withSliders | 14461 | 4 | — | 0190-sliders.js |
| sliderOf | 14468 | 9 | — | 0190-sliders.js |
| sliderSet | 14477 | 5 | — | 0190-sliders.js |
| sliderValues | 14482 | 5 | — | 0190-sliders.js |
| sliderShown | 14487 | 1 | — | 0190-sliders.js |
| sliderBox | 14490 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14618 | 22 | — | 0190-sliders.js |
| sliderGif | 14642 | 39 | — | 0190-sliders.js |
| frameWithBand | 14682 | 12 | — | 0190-sliders.js |
| closedCurve | 14696 | 6 | — | 0190-sliders.js |
| selfCrossings | 14708 | 35 | — | 0190-sliders.js |
| crossesItself | 14743 | 40 | — | 0190-sliders.js |
| polarCover | 14792 | 42 | — | 0190-sliders.js |
| overlapShare | 14834 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14874 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14905 | 1 | — | 0190-sliders.js |
| curveValue | 14906 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14927 | 23 | — | 0190-sliders.js |
| computeCurves | 14950 | 12 | — | 0190-sliders.js |
| curvesBox | 14963 | 8 | — | 0190-sliders.js |
| drawCurves | 14971 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14991 | 10 | — | 0190-sliders.js |
| openPlot | 15001 | 213 | — | 0190-sliders.js |
| openPlotWith | 15222 | 30 | — | 0190-sliders.js |
| askEngine | 15257 | 4 | — | 0190-sliders.js |
| askNumber | 15266 | 4 | — | 0190-sliders.js |
| askText | 15272 | 1 | — | 0190-sliders.js |
| withoutC | 15276 | 8 | — | 0190-sliders.js |
| applyPending | 15285 | 45 | — | 0190-sliders.js |
| compute | 15330 | 98 | — | 0190-sliders.js |
| autoView | 15428 | 50 | — | 0190-sliders.js |
| ctlRoom | 15479 | 4 | — | 0190-sliders.js |
| withoutRoom | 15484 | 5 | — | 0190-sliders.js |
| gifRoom | 15490 | 5 | — | 0190-sliders.js |
| niceStep | 15495 | 6 | — | 0190-sliders.js |
| fmt | 15502 | 7 | — | 0190-sliders.js |
| gridValues | 15511 | 8 | — | 0190-sliders.js |
| viewOk | 15520 | 4 | — | 0190-sliders.js |
| draw | 15524 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15635 | 27 | — | 0190-sliders.js |
| shortValue | 15664 | 10 | — | 0190-sliders.js |
| zoom | 15674 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15705 | 134 | — | 0190-sliders.js |
| showPoint | 15839 | 22 | — | 0190-sliders.js |
| setItems | 15862 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15894 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15942 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15943 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15948 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15964 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15968 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15969 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15984 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16013 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16027 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16052 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16114 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16119 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16122 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16126 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16138 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16152 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16158 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16167 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16193 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16211 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16235 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16247 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16256 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16261 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16269 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16289 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16312 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16322 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16336 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16362 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16364 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16370 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16392 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16394 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16414 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16437 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16443 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16450 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16472 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16503 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16509 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16519 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16551 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16571 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16573 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16583 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16601 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16609 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16616 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16633 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16645 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16658 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16660 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16665 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16671 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16672 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16674 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16675 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16682 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16692 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16700 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16752 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16773 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16778 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16786 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16801 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16833 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16902 | 65 | — | 0230-area.js |
| syncAreaBox | 16968 | 8 | — | 0230-area.js |
| setAreaOpen | 16978 | 11 | — | 0230-area.js |
| revToggled | 16991 | 11 | — | 0230-area.js |
| revFailed | 17010 | 6 | — | 0230-area.js |
| revLit | 17016 | 1 | — | 0230-area.js |
| revTo3d | 17017 | 25 | — | 0230-area.js |
| revHint | 17044 | 13 | — | 0230-area.js |
| revReady | 17059 | 7 | — | 0230-area.js |
| buildShapes | 17070 | 27 | — | 0230-area.js |
| buildShapes2d | 17097 | 1 | — | 0230-area.js |
| drawShape2d | 17100 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17112 | 23 | — | 0230-area.js |
| areaG | 17135 | 1 | — | 0230-area.js |
| areaTyped | 17139 | 1 | — | 0230-area.js |
| areaPairChanged | 17140 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17212 | 16 | — | 0230-area.js |
| findCrossings | 17232 | 44 | — | 0230-area.js |
| crossingsOver | 17279 | 12 | — | 0230-area.js |
| short | 17292 | 1 | — | 0230-area.js |
| splitRoots | 17294 | 8 | — | 0230-area.js |
| computeArea | 17305 | 12 | — | 0230-area.js |
| areaNotDrawn | 17318 | 10 | — | 0230-area.js |
| areaKey | 17329 | 4 | — | 0230-area.js |
| showAreaMode | 17333 | 7 | — | 0230-area.js |
| setAreaMode | 17340 | 11 | — | 0230-area.js |
| revealArea | 17352 | 9 | — | 0230-area.js |
| computeAreaOnly | 17362 | 95 | — | 0230-area.js |
| seriesY | 17459 | 11 | — | 0230-area.js |
| drawArea | 17470 | 88 | — | 0230-area.js |
| fmtK | 17559 | 5 | — | 0230-area.js |
| revState | 17565 | 4 | — | 0230-area.js |
| revUndoable | 17569 | 12 | — | 0230-area.js |
| revRestore | 17581 | 7 | — | 0230-area.js |
| revOpen | 17589 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17608 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17609 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17611 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17616 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17628 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17631 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17644 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17659 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17708 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17715 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17722 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17733 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17756 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17777 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17791 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17801 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17805 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17860 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17862 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18008 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18035 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18126 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18272 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18304 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18317 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18333 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18334 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18336 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18348 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18361 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18368 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18372 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18383 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18589 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18606 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18772 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18790 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18793 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18817 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18837 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18844 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18869 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18882 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18948 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19061 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19096 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19109 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19139 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19161 | 1 | — | 0260-volume.js |
| shapeTo3d | 19163 | 7 | — | 0260-volume.js |
| buildVolume3d | 19170 | 146 | — | 0260-volume.js |
| volumeAuto | 19318 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19330 | 7 | — | 0260-volume.js |
| drawSphere | 19339 | 26 | — | 0260-volume.js |
| clearVolume | 19366 | 8 | — | 0260-volume.js |
| setVolumeShade | 19376 | 15 | — | 0260-volume.js |
| solidNow | 19399 | 7 | — | 0260-volume.js |
| showSolidValues | 19406 | 17 | — | 0260-volume.js |
| solidRefresh | 19424 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19429 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19436 | 30 | — | 0260-volume.js |
| volumeSetup | 19467 | 10 | — | 0260-volume.js |
| realRegion | 19487 | 10 | — | 0260-volume.js |
| findRealRegion | 19497 | 58 | — | 0260-volume.js |
| signChanges | 19556 | 9 | — | 0260-volume.js |
| polar | 19565 | 1 | — | 0260-volume.js |
| regionExpr | 19568 | 6 | — | 0260-volume.js |
| regionNumeric | 19576 | 10 | — | 0260-volume.js |
| regionDigits | 19587 | 1 | — | 0260-volume.js |
| regionExact | 19593 | 1 | — | 0260-volume.js |
| regionIntegral | 19596 | 8 | — | 0260-volume.js |
| aboutValue | 19605 | 1 | — | 0260-volume.js |
| computeVolume | 19608 | 32 | — | 0260-volume.js |
| encOffer | 19643 | 9 | — | 0260-volume.js |
| computeSurface | 19654 | 71 | — | 0260-volume.js |
| encD | 19748 | 1 | — | 0260-volume.js |
| encGrid | 19750 | 5 | — | 0260-volume.js |
| encParts | 19756 | 22 | — | 0260-volume.js |
| encEdge | 19780 | 14 | — | 0260-volume.js |
| nearSimples | 19795 | 12 | — | 0260-volume.js |
| nearSimple | 19807 | 1 | — | 0260-volume.js |
| shiftSq | 19809 | 1 | — | 0260-volume.js |
| encValues | 19811 | 1 | — | 0260-volume.js |
| encRound | 19813 | 39 | — | 0260-volume.js |
| encRect | 19854 | 33 | — | 0260-volume.js |
| encSum | 19889 | 28 | — | 0260-volume.js |
| encNumeric | 19919 | 6 | — | 0260-volume.js |
| encText | 19926 | 12 | — | 0260-volume.js |
| encExpr | 19940 | 13 | — | 0260-volume.js |
| encIntegral | 19955 | 20 | — | 0260-volume.js |
| encRegion | 19978 | 34 | — | 0260-volume.js |
| computeEnclosed | 20013 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20103 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20104 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20117 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20129 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20150 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20152 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20252 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20325 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20342 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20342 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20344 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20352 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20367 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20375 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20381 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20416 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20426 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20438 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20522 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20528 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20537 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20616 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20618 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20627 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20652 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20683 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20749 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20769 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20782 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20793 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20794 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20800 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20858 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20859 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20859 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20860 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20861 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20862 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20863 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20900 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20914 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20915 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20921 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20945 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20954 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20989 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20996 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20999 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21006 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21024 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21031 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21059 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21065 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21066 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21256 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21269 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21319 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21327 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21343 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21377 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21395 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21396 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21403 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21409 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21421 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21426 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21441 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21460 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21481 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21531 | 10 | — | 0290-3d-plot-1.js |
| labText | 21542 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21545 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21546 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21557 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21572 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21577 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21596 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21611 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21640 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21642 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21644 | 1 | — | 0290-3d-plot-1.js |
| digits | 21646 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21656 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21660 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21667 | 29 | — | 0290-3d-plot-1.js |
| digText | 21697 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21706 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21708 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21710 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21714 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21726 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21806 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21815 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21831 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21838 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22011 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22038 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22067 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22088 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22100 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22113 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22126 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22184 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22187 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22216 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22294 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22325 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22366 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22411 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22418 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22424 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22433 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22438 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22444 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22445 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22446 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22450 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22451 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22452 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22460 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22512 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22536 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22593 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22623 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22656 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22680 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22687 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22746 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22753 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22964 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22983 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23026 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23029 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23030 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23032 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23036 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23042 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23157 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23206 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23226 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23361 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23374 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23431 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23552 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23717 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23760 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23961 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23982 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23984 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23995 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24014 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24045 | 1 | — | 0310-3d-plot-3.js |
| pp | 24047 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24050 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24057 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24067 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24074 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24112 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24152 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24160 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24167 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24197 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24199 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24206 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24223 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24237 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24312 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24427 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24497 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24526 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24579 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24604 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24663 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24675 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24927 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24931 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25718 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25731 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25752 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25783 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26003 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26004 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26006 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26015 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26016 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26018 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26021 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26022 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26028 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26039 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26040 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26053 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26086 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26100 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26120 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26143 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26167 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26187 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26204 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26209 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26215 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26229 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26230 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26247 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26273 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26287 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26311 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26324 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26351 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26895 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26901 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26905 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26906 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26907 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26913 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26932 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26990 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26994 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27000 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27008 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27021 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27226 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27283 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27286 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27289 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27290 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27291 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27317 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27324 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27336 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27345 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27365 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27388 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27394 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27398 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27417 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27455 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27499 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27533 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27535 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27536 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27542 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27544 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27556 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27569 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27581 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27592 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27611 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27624 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27646 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27653 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27665 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27670 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27715 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27743 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27758 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27806 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28054 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28079 | 14 | — | 0380-user-definitions.js |
| noteNames | 28094 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28113 | 8 | — | 0380-user-definitions.js |
| noArgument | 28122 | 1 | — | 0380-user-definitions.js |
| savedForm | 28124 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28129 | 30 | — | 0380-user-definitions.js |
| renameDef | 28163 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28174 | 5 | — | 0380-user-definitions.js |
| defsNow | 28212 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28218 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28234 | 1 | — | 0380-user-definitions.js |
| openDefs | 28235 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28390 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28398 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28417 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28445 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28455 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28456 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28465 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28476 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28486 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28530 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28551 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28563 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28576 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28589 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28590 | 28 | — | 0400-history-search-selection.js |
| selKey | 28623 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28624 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28648 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28673 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28681 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28710 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28717 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28731 | 15 | — | 0400-history-search-selection.js |
| selMore | 28746 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28819 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28824 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28836 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28837 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28853 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28862 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28892 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28906 | 7 | — | 0410-memory-keys.js |
| showMemory | 28913 | 12 | — | 0410-memory-keys.js |
| memOp | 28931 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28951 | 1 | — | 0410-memory-keys.js |
| memRecall | 28960 | 3 | — | 0410-memory-keys.js |
| memAdd | 28965 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29036 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29047 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29061 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29078 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29083 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29100 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29110 | 5 | — | 0420-what-is-new.js |
| CARDS | 29117 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29126 | 5 | — | 0420-what-is-new.js |
| closeNews | 29133 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29134 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29178 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29201 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29202 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29205 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29216 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29218 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29246 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29252 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29260 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29265 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29274 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29324 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29326 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29342 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29352 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29362 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29370 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29372 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29393 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29415 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29433 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29442 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29459 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29462 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29468 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29477 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29487 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29498 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29523 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29527 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29534 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29555 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29556 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29570 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29576 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29582 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29597 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29701 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29708 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29736 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29742 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29751 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29758 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29765 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29771 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29776 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29781 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29782 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29783 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29792 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29797 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29808 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29815 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29839 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29842 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29859 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29890 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29900 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29905 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29908 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29911 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29915 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29926 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29945 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30167 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30184 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30186 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30194 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30198 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30205 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30214 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30221 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30228 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30251 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30252 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30256 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30268 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30282 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30344 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30377 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30464 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30477 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30514 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30516 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30518 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30521 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30528 | 1 | — | 0440-everyday-calculations.js |
| grown | 30531 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30533 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30612 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30614 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30653 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30662 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30663 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30665 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30665 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30672 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30678 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30679 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30680 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30682 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30684 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30701 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30706 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30765 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30775 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30785 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30883 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30957 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31006 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31083 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31127 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31137 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31197 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31204 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31206 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31226 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31227 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31228 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31230 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31233 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31234 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31280 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31295 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31299 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31305 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31311 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31358 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31374 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31376 | 5 | — | 0460-statistics-1.js |
| statNum | 31382 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31397 | 5 | — | 0460-statistics-1.js |
| statVal | 31406 | 4 | — | 0460-statistics-1.js |
| statPlain | 31418 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31429 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31441 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31453 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31466 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31473 | 4 | — | 0460-statistics-1.js |
| statMedian | 31483 | 1 | — | 0460-statistics-1.js |
| statSum | 31487 | 5 | — | 0460-statistics-1.js |
| statOne | 31493 | 17 | — | 0460-statistics-1.js |
| allSame | 31513 | 1 | — | 0460-statistics-1.js |
| statLine | 31516 | 17 | — | 0460-statistics-1.js |
| statR2 | 31535 | 10 | — | 0460-statistics-1.js |
| statModels | 31546 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31663 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31677 | 1 | — | 0460-statistics-1.js |
| notePut | 31678 | 1 | — | 0460-statistics-1.js |
| noteSum | 31679 | 1 | — | 0460-statistics-1.js |
| cellPut | 31682 | 1 | — | 0460-statistics-1.js |
| cellSum | 31683 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31684 | 21 | — | 0460-statistics-1.js |
| slipKey | 31733 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31735 | 155 | — | 0460-statistics-1.js |
| importDecode | 31907 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31925 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31946 | 7 | — | 0460-statistics-1.js |
| importParse | 31954 | 33 | — | 0460-statistics-1.js |
| importFailText | 31987 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32001 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32016 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32092 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32116 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32122 | 2 | — | 0460-statistics-1.js |
| noteWord | 32126 | 1 | — | 0460-statistics-1.js |
| noteUses | 32128 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32142 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32832 | 9 | — | 0470-statistics-2.js |
| DISTS | 32842 | 7 | — | 0470-statistics-2.js |
| distCheck | 32851 | 7 | — | 0470-statistics-2.js |
| distPdf | 32859 | 14 | — | 0470-statistics-2.js |
| distMoments | 32894 | 7 | — | 0470-statistics-2.js |
| distRange | 32901 | 8 | — | 0470-statistics-2.js |
| distExpr | 32915 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32930 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32950 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32993 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33021 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33037 | 8 | — | 0470-statistics-2.js |
| tickNum | 33045 | 1 | — | 0470-statistics-2.js |
| binStep | 33049 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33060 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33062 | 1 | — | 0470-statistics-2.js |
| statsNow | 33068 | 1 | — | 0470-statistics-2.js |
| statsWith | 33075 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33087 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33110 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33124 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33878 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33884 | 5 | — | 0470-statistics-2.js |
| unitKind | 33902 | 1 | — | 0470-statistics-2.js |
| convUnits | 33905 | 1 | — | 0470-statistics-2.js |
| unitShort | 33907 | 1 | — | 0470-statistics-2.js |
| unitName | 33909 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33911 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33912 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33914 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33916 | 4 | — | 0470-statistics-2.js |
| plainText | 33926 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33928 | 6 | — | 0470-statistics-2.js |
| currencySign | 33935 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33942 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33948 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33950 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33953 | 1 | — | 0470-statistics-2.js |
| unitParts | 33955 | 13 | — | 0470-statistics-2.js |
| unitWords | 33969 | 1 | — | 0470-statistics-2.js |
| unitFind | 33971 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33993 | 33 | — | 0470-statistics-2.js |
| openConverter | 34028 | 5 | — | 0470-statistics-2.js |
| convertPane | 34040 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34047 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34509 | 6 | — | 0480-tools-1.js |
| toolTexts | 34520 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34533 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34542 | 4 | — | 0480-tools-1.js |
| toolMoment | 34551 | 1 | — | 0480-tools-1.js |
| toolCopy | 34552 | 1 | — | 0480-tools-1.js |
| toolKeep | 34553 | 1 | — | 0480-tools-1.js |
| toolMemo | 34555 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34556 | 1 | — | 0480-tools-1.js |
| itApi | 34557 | 8 | — | 0480-tools-1.js |
| loadCAD | 34566 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34572 | 4 | — | 0480-tools-1.js |
| cadApi | 34576 | 12 | — | 0480-tools-1.js |
| openCAD | 34588 | 4 | — | 0480-tools-1.js |
| pickCad | 34594 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34619 | 8 | — | 0480-tools-1.js |
| cadArrived | 34627 | 26 | — | 0480-tools-1.js |
| loadAR | 34654 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34657 | 4 | — | 0480-tools-1.js |
| arApi | 34663 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34670 | 3 | — | 0480-tools-1.js |
| loadTech | 34676 | 4 | — | 0480-tools-1.js |
| jsonOf | 34680 | 1 | — | 0480-tools-1.js |
| techApi | 34681 | 23 | — | 0480-tools-1.js |
| openTech | 34704 | 3 | — | 0480-tools-1.js |
| openToolLine | 34708 | 1 | — | 0480-tools-1.js |
| itKindOf | 34713 | 17 | — | 0480-tools-1.js |
| itWork | 34730 | 4 | — | 0480-tools-1.js |
| itPreview | 34735 | 8 | — | 0480-tools-1.js |
| itCommit | 34744 | 13 | — | 0480-tools-1.js |
| updateItBand | 34760 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34776 | 3 | — | 0480-tools-1.js |
| useTool | 34779 | 11 | — | 0480-tools-1.js |
| toolRow | 34790 | 5 | — | 0480-tools-1.js |
| openTools | 34796 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34864 | 2 | — | 0480-tools-1.js |
| PV | 34867 | 23 | — | 0480-tools-1.js |
| PHYS | 34892 | 146 | — | 0480-tools-1.js |
| typedSig | 35040 | 8 | — | 0480-tools-1.js |
| sigRound | 35052 | 17 | — | 0480-tools-1.js |
| unitShow | 35070 | 1 | — | 0480-tools-1.js |
| supNum | 35071 | 1 | — | 0480-tools-1.js |
| unitDim | 35074 | 8 | — | 0480-tools-1.js |
| closedExpr | 35085 | 1 | — | 0480-tools-1.js |
| physValue | 35086 | 16 | — | 0480-tools-1.js |
| physParse | 35103 | 6 | — | 0480-tools-1.js |
| physAsk | 35122 | 1 | — | 0480-tools-1.js |
| physGate | 35124 | 21 | — | 0480-tools-1.js |
| physSolve | 35145 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35197 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35394 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35395 | 1 | — | 0480-tools-1.js |
| prRng | 35398 | 5 | — | 0480-tools-1.js |
| prGcd | 35403 | 1 | — | 0480-tools-1.js |
| prQ | 35404 | 1 | — | 0480-tools-1.js |
| prQtext | 35405 | 1 | — | 0480-tools-1.js |
| prPoly | 35408 | 9 | — | 0480-tools-1.js |
| prMake | 35418 | 75 | — | 0480-tools-1.js |
| prSteps | 35494 | 1 | — | 0480-tools-1.js |
| prAsk | 35495 | 6 | — | 0480-tools-1.js |
| prAnswer | 35502 | 8 | — | 0480-tools-1.js |
| prParts | 35511 | 7 | — | 0480-tools-1.js |
| prJudge | 35519 | 23 | — | 0480-tools-1.js |
| prHint | 35543 | 11 | — | 0480-tools-1.js |
| prRedo | 35554 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35555 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35556 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35560 | 2 | — | 0480-tools-1.js |
| prIsIT | 35562 | 1 | — | 0480-tools-1.js |
| prSub | 35563 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35564 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35565 | 76 | — | 0480-tools-1.js |
| prAskIT | 35641 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35667 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35679 | 18 | — | 0480-tools-1.js |
| prHintIT | 35698 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35726 | 32 | — | 0480-tools-1.js |
| itGoName | 35874 | 6 | — | 0490-tools-2.js |
| itGo | 35880 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35885 | 23 | — | 0490-tools-2.js |
| openITIndex | 35908 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35922 | 13 | — | 0490-tools-2.js |
| prPrint | 35935 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35945 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36055 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36139 | 1 | — | 0490-tools-2.js |
| cardOf | 36148 | 1 | — | 0490-tools-2.js |
| levelName | 36149 | 1 | — | 0490-tools-2.js |
| openLearn | 36150 | 31 | — | 0490-tools-2.js |
| cardGraph | 36182 | 37 | — | 0490-tools-2.js |
| cardExample | 36223 | 18 | — | 0490-tools-2.js |
| cardSection | 36241 | 1 | — | 0490-tools-2.js |
| symLearned | 36258 | 1 | — | 0490-tools-2.js |
| symDictInto | 36259 | 25 | — | 0490-tools-2.js |
| symExample | 36288 | 7 | — | 0490-tools-2.js |
| symSlider | 36296 | 28 | — | 0490-tools-2.js |
| openSymCard | 36325 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36352 | 33 | — | 0490-tools-2.js |
| openCard | 36386 | 34 | — | 0490-tools-2.js |
| autoArgs | 36421 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36422 | 27 | — | 0490-tools-2.js |
| keyWhere | 36453 | 8 | — | 0490-tools-2.js |
| howShown | 36461 | 1 | — | 0490-tools-2.js |
| howGo | 36462 | 1 | — | 0490-tools-2.js |
| howRow | 36463 | 9 | — | 0490-tools-2.js |
| cardForLine | 36473 | 24 | — | 0490-tools-2.js |
| cardKeys | 36498 | 1 | — | 0490-tools-2.js |
| cardHow | 36503 | 7 | — | 0490-tools-2.js |
| lsE | 36511 | 1 | — | 0490-tools-2.js |
| lsS | 36512 | 1 | — | 0490-tools-2.js |
| ownText | 36514 | 1 | — | 0490-tools-2.js |
| lessonFill | 36525 | 10 | — | 0490-tools-2.js |
| prHow | 36537 | 1 | — | 0490-tools-2.js |
| unitSheet | 36540 | 10 | — | 0490-tools-2.js |
| newestLine | 36553 | 1 | — | 0490-tools-2.js |
| openToolId | 36554 | 1 | — | 0490-tools-2.js |
| open3dTry | 36562 | 7 | — | 0490-tools-2.js |
| needLine | 36569 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36570 | 36 | — | 0490-tools-2.js |
| openAppCard | 36606 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36625 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36630 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36638 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36650 | 8 | — | 0500-lists.js |
| openLists | 36658 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36682 | 2 | — | 0510-result-actions.js |
| copyActs | 36684 | 1 | — | 0510-result-actions.js |
| valueSheet | 36685 | 6 | — | 0510-result-actions.js |
| resultSheet | 36699 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36712 | 7 | — | 0510-result-actions.js |
| keepResult | 36727 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36737 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36913 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37121 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37163 | 1 | — | 0520-settings.js |
| updateChips | 37164 | 12 | — | 0520-settings.js |
| fitBar | 37184 | 6 | — | 0520-settings.js |
| fitEntry | 37209 | 28 | — | 0520-settings.js |
| fieldInSight | 37239 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37249 | 10 | — | 0520-settings.js |
| precisionOther | 37260 | 6 | — | 0520-settings.js |
| cycle | 37266 | 7 | — | 0520-settings.js |
| quickNow | 37277 | 1 | — | 0520-settings.js |
| quickSheet | 37278 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37300 | 6 | — | 0520-settings.js |
| saveSettings | 37311 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37329 | 5 | — | 0530-about.js |
| shareApp | 37335 | 6 | — | 0530-about.js |
| sendFeedback | 37343 | 9 | — | 0530-about.js |
| openAbout | 37352 | 53 | — | 0530-about.js |
| loadLicenses | 37406 | 10 | — | 0530-about.js |
| openLicenses | 37416 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37445 | 1 | — | 0540-pro.js |
| proPrompt | 37451 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37488 | 5 | — | 0540-pro.js |
| openTerms | 37496 | 1 | — | 0540-pro.js |
| cautionLine | 37502 | 4 | — | 0540-pro.js |
| joinSentences | 37507 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37512 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37524 | 1 | — | 0540-pro.js |
| PRO_LINE | 37526 | 24 | — | 0540-pro.js |
| PRO_INFO | 37551 | 32 | — | 0540-pro.js |
| proFeatures | 37587 | 7 | — | 0540-pro.js |
| proIco | 37617 | 6 | — | 0540-pro.js |
| freeFeatures | 37624 | 6 | — | 0540-pro.js |
| openPro | 37630 | 7 | — | 0540-pro.js |
| proStrip | 37641 | 18 | — | 0540-pro.js |
| fillPro | 37659 | 78 | — | 0540-pro.js |
| buyPro | 37737 | 4 | — | 0540-pro.js |
| restorePro | 37741 | 5 | — | 0540-pro.js |
| proChanged | 37747 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37763 | 30 | — | 0550-export.js |
| plainNumber | 37798 | 4 | — | 0550-export.js |
| clearHistImport | 37810 | 4 | histImport | 0550-export.js |
| importHistory | 37814 | 6 | histImport | 0550-export.js |
| csvContext | 37835 | 6 | — | 0550-export.js |
| readContext | 37841 | 13 | — | 0550-export.js |
| mapSnapshot | 37854 | 1 | — | 0550-export.js |
| fitFormOk | 37859 | 1 | — | 0550-export.js |
| histArith | 37860 | 1 | — | 0550-export.js |
| histValueOk | 37861 | 1 | — | 0550-export.js |
| saysExact | 37864 | 1 | — | 0550-export.js |
| keptValueOk | 37865 | 1 | — | 0550-export.js |
| histDec | 37873 | 1 | — | 0550-export.js |
| histKindCell | 37881 | 1 | — | 0550-export.js |
| histValueCell | 37889 | 1 | — | 0550-export.js |
| histSolFits | 37892 | 9 | — | 0550-export.js |
| histValueFits | 37904 | 21 | — | 0550-export.js |
| histToolFromFile | 37929 | 15 | — | 0550-export.js |
| exprForm | 37948 | 1 | — | 0550-export.js |
| histKeyExpr | 37949 | 1 | — | 0550-export.js |
| histFromComma | 37951 | 7 | — | 0550-export.js |
| histFromFile | 37962 | 6 | — | 0550-export.js |
| histExprFromFile | 37971 | 4 | — | 0550-export.js |
| histMinute | 37977 | 1 | — | 0550-export.js |
| histFileSame | 37990 | 23 | — | 0550-export.js |
| histAnswerKey | 38016 | 6 | — | 0550-export.js |
| histSameLine | 38025 | 2 | — | 0550-export.js |
| renumberRead | 38031 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38046 | 6 | — | 0550-export.js |
| parseHistoryFile | 38053 | 98 | — | 0550-export.js |
| histCsvKey | 38176 | 1 | — | 0550-export.js |
| readHistoryFile | 38185 | 85 | histPinned | 0550-export.js |
| historyFileText | 38274 | 1 | — | 0550-export.js |
| exportHistory | 38277 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38301 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38306 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38314 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38324 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38330 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38339 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38357 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38387 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38410 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38422 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38433 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38471 | 7 | — | 0570-back-pause.js |
| resetKeys | 38482 | 5 | — | 0570-back-pause.js |
| resetSheet | 38487 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38512 | 12 | — | 0570-back-pause.js |
| undoReady | 38526 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38530 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38532 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38535 | 7 | — | 0570-back-pause.js |
| resetAll | 38542 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38572 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38581 | 23 | — | 0570-back-pause.js |
| defsOf | 38604 | 1 | — | 0570-back-pause.js |
| namesGone | 38606 | 10 | — | 0570-back-pause.js |
| putBackLater | 38619 | 7 | — | 0570-back-pause.js |
| lostSheet | 38628 | 10 | — | 0570-back-pause.js |
| resetUndo | 38638 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38699 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38708 | 4 | — | 0570-back-pause.js |
| plainObj | 38712 | 1 | — | 0570-back-pause.js |
| keptInner | 38714 | 1 | — | 0570-back-pause.js |
| nameOk | 38716 | 1 | — | 0570-back-pause.js |
| textOk | 38717 | 1 | — | 0570-back-pause.js |
| defVarOk | 38718 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38719 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38722 | 2 | — | 0570-back-pause.js |
| backupValue | 38725 | 57 | — | 0570-back-pause.js |
| backupCheck | 38785 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38834 | 4 | — | 0570-back-pause.js |
| utf8Size | 38859 | 10 | — | 0570-back-pause.js |
| megabytes | 38869 | 1 | — | 0570-back-pause.js |
| groupedInt | 38870 | 1 | — | 0570-back-pause.js |
| backupOver | 38872 | 35 | — | 0570-back-pause.js |
| backupData | 38908 | 24 | — | 0570-back-pause.js |
| backupExport | 38932 | 31 | — | 0570-back-pause.js |
| backupSaved | 38964 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38978 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38996 | 13 | — | 0570-back-pause.js |
| backupArrived | 39010 | 7 | — | 0570-back-pause.js |
| backupSheet | 39018 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39048 | 1 | — | 0570-back-pause.js |
| defineEach | 39050 | 13 | — | 0570-back-pause.js |
| backupApply | 39063 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39114 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39115 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39148 | 3 | — | 0580-boot.js |
| activeSkin | 39151 | 1 | — | 0580-boot.js |
| skinFace | 39153 | 6 | — | 0580-boot.js |
| openSettingAt | 39160 | 8 | — | 0580-boot.js |
| openThemes | 39169 | 5 | — | 0580-boot.js |
| closeSkinTip | 39179 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39180 | 21 | skinTip | 0580-boot.js |
| tellBars | 39204 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39214 | 7 | — | 0580-boot.js |
| addKeyHint | 39222 | 4 | — | 0580-boot.js |
| syncKeyHints | 39226 | 6 | — | 0580-boot.js |
| fitKeyHints | 39234 | 13 | — | 0580-boot.js |
| applyTheme | 39248 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39279 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39304 | 19 | — | 0580-boot.js |
| chooseLanguage | 39326 | 5 | — | 0580-boot.js |
| langAutoLabel | 39332 | 5 | — | 0580-boot.js |
| langAutoNote | 39337 | 1 | — | 0580-boot.js |
| setLanguage | 39338 | 27 | — | 0580-boot.js |
| laterScript | 39394 | 23 | — | 0580-boot.js |
| holdTaps | 39419 | 18 | — | 0580-boot.js |
| readKatex | 39438 | 19 | — | 0580-boot.js |
| afterStart | 39458 | 1 | — | 0580-boot.js |
| boot | 39459 | 33 | — | 0580-boot.js |
| startEngine | 39494 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39496 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39541 | 7 | — | 0580-boot.js |
