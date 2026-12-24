# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,853、ページの関数の一番上の関数 1,640、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22914 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30802 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29833 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24301 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5114 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22658 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25739 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27700 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34359 | 208 | settings | 0520-settings.js |
| openPlot | 13545 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31554 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16468 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24953 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21744 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32604 | 193 | tools | 0480-tools-1.js |
| openWhole | 8890 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19062 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20737 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19828 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16691 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21536 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11250 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29433 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32355 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16211 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17254 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26092 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4593 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15963 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14243 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11416 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1736 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2727 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27934 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1603 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10620 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1743 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2232 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2468 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26262 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8013 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2692 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26390 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29706 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1740 | 48 | 2 | keepLine, releaseKept |
| histSel | 1718 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1745 | 7 | 2 | liveCell, liveCellOff |
| page | 2027 | 7 | 2 | setPage, settingsChanged |
| sugData | 12365 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1720 | 5 | 2 | memAdd, memOp |
| backupTip | 36480 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1718 | 4 | 2 | closeNews, showNews |
| fromBand | 1746 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5083 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5083 | 3 | 2 | commit, commitWork |
| skinTip | 36545 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1718 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1745 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1816 | 2 | 2 | autoFold, foldKeys |
| refitT | 778 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 859 | 1 | 2 | openSettings, saveSettings |
| livePending | 1744 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5083 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11799 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12365 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35190 | 1 | 2 | clearHistImport, importHistory |
| S | 827 | 81 | 1 | openSettings |
| NF | 898 | 44 | 1 | applyNumFmt |
| commaMode | 898 | 34 | 1 | applyNumFmt |
| engineReady | 3370 | 11 | 1 | startEngine |
| ansNos | 1620 | 9 | 1 | setAnsNos |
| PRO | 1169 | 6 | 1 | proChanged |
| keysFolded | 2276 | 6 | 1 | foldKeys |
| dualKeys | 2232 | 5 | 1 | applyDualKeys |
| histTouching | 1759 | 4 | 1 | histTouchEnd |
| rpnKeys | 2187 | 4 | 1 | buildKeypad |
| digitsSeen | 27138 | 4 | 1 | digitsMark |
| histReveal | 1749 | 3 | 1 | revealHistLine |
| pinch | 1876 | 3 | 1 | bindPinch |
| engineName | 34703 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1744 | 2 | 1 | showPreview |
| progEl | 2404 | 2 | 1 | progBand |
| previewTimer | 3370 | 2 | 1 | exprChanged |
| busyTimer | 5083 | 2 | 1 | commitWork |
| flashTimer | 5399 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 778 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 756 | 1 | — | 0040-settings.js |
| clampText | 757 | 1 | — | 0040-settings.js |
| textFactor | 758 | 1 | — | 0040-settings.js |
| textScale | 759 | 1 | — | 0040-settings.js |
| histScale | 760 | 1 | — | 0040-settings.js |
| wrapMode | 768 | 1 | — | 0040-settings.js |
| wrapChars | 769 | 1 | — | 0040-settings.js |
| applyWrap | 770 | 5 | — | 0040-settings.js |
| applyTextSize | 779 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 795 | 5 | refitT | 0040-settings.js |
| setTextFactor | 802 | 8 | — | 0040-settings.js |
| saveSettings | 860 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 880 | 4 | — | 0050-number-format.js |
| localeFormat | 887 | 11 | — | 0050-number-format.js |
| groupLike | 905 | 14 | — | 0050-number-format.js |
| applyNumFmt | 920 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 952 | 14 | — | 0050-number-format.js |
| isDigit | 966 | 1 | — | 0050-number-format.js |
| ungroupDots | 972 | 5 | — | 0050-number-format.js |
| unApart | 980 | 1 | — | 0050-number-format.js |
| toInternal | 981 | 12 | — | 0050-number-format.js |
| basedPoint | 994 | 1 | — | 0050-number-format.js |
| toDisplay | 997 | 1 | — | 0050-number-format.js |
| answerDisplay | 999 | 1 | — | 0050-number-format.js |
| withSigns | 1000 | 7 | — | 0050-number-format.js |
| displayed | 1007 | 8 | — | 0050-number-format.js |
| mathSource | 1032 | 13 | — | 0050-number-format.js |
| commaMath | 1046 | 17 | — | 0050-number-format.js |
| decSign | 1064 | 1 | — | 0050-number-format.js |
| digitSpaces | 1076 | 23 | — | 0050-number-format.js |
| groupedRun | 1102 | 11 | — | 0050-number-format.js |
| barsProblem | 1116 | 5 | — | 0050-number-format.js |
| formatProblem | 1122 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1170 | 8 | — | 0060-pro.js |
| proOffered | 1178 | 1 | — | 0060-pro.js |
| hasPro | 1179 | 1 | — | 0060-pro.js |
| proGate | 1250 | 6 | — | 0060-pro.js |
| maxPrecision | 1256 | 1 | — | 0060-pro.js |
| try3dLeft | 1266 | 4 | — | 0060-pro.js |
| can3d | 1270 | 1 | — | 0060-pro.js |
| may3d | 1272 | 1 | — | 0060-pro.js |
| open3dOk | 1274 | 6 | — | 0060-pro.js |
| startTry3d | 1280 | 6 | — | 0060-pro.js |
| endTry3d | 1287 | 7 | — | 0060-pro.js |
| showTry3d | 1294 | 1 | — | 0060-pro.js |
| trycadLeft | 1299 | 1 | — | 0060-pro.js |
| trycadMark | 1303 | 1 | — | 0060-pro.js |
| trycadWasOn | 1304 | 1 | — | 0060-pro.js |
| cadOk | 1305 | 12 | — | 0060-pro.js |
| endTrycad | 1317 | 6 | — | 0060-pro.js |
| left3d | 1325 | 6 | — | 0060-pro.js |
| reviewApi | 1355 | 4 | — | 0060-pro.js |
| reviewRec | 1359 | 1 | — | 0060-pro.js |
| installTime | 1367 | 6 | — | 0060-pro.js |
| reviewWhy | 1374 | 22 | — | 0060-pro.js |
| reviewMoment | 1397 | 6 | — | 0060-pro.js |
| askReview | 1403 | 6 | — | 0060-pro.js |
| reviewNote | 1409 | 1 | — | 0060-pro.js |
| noteUse | 1415 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1420 | 9 | — | 0060-pro.js |
| reviewDone | 1430 | 7 | — | 0060-pro.js |
| decimalsOnly | 1444 | 1 | — | 0060-pro.js |
| optsFor | 1445 | 4 | — | 0060-pro.js |
| addNotes | 1452 | 4 | — | 0060-pro.js |
| exactBeside | 1459 | 4 | — | 0060-pro.js |
| plainerForms | 1463 | 17 | — | 0060-pro.js |
| engineOpts | 1480 | 7 | — | 0060-pro.js |
| timeLimit | 1510 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1528 | 14 | — | 0070-history.js |
| histLineCheck | 1568 | 16 | — | 0070-history.js |
| validAnsNo | 1584 | 1 | — | 0070-history.js |
| histNoOf | 1602 | 1 | — | 0070-history.js |
| numberLines | 1605 | 6 | histNo | 0070-history.js |
| ansSkip | 1619 | 1 | — | 0070-history.js |
| setAnsNos | 1628 | 4 | ansNos | 0070-history.js |
| ansOf | 1634 | 13 | — | 0070-history.js |
| ansFollowHistory | 1649 | 12 | — | 0070-history.js |
| ansNowIndex | 1662 | 6 | — | 0070-history.js |
| ansNowAt | 1669 | 6 | — | 0070-history.js |
| toAsk | 1690 | 1 | — | 0070-history.js |
| askUses | 1691 | 16 | — | 0070-history.js |
| saveHistoryNow | 1708 | 1 | — | 0070-history.js |
| trimHistory | 1711 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1770 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1776 | 1 | — | 0080-elements-1.js |
| histUser | 1777 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1778 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1804 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1819 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1830 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1852 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1858 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1877 | 1 | — | 0080-elements-1.js |
| pinchApply | 1880 | 9 | — | 0080-elements-1.js |
| freezeLong | 1893 | 9 | — | 0080-elements-1.js |
| thawLong | 1902 | 1 | — | 0080-elements-1.js |
| bindPinch | 1903 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2013 | 1 | — | 0080-elements-1.js |
| makeKey | 2052 | 45 | — | 0080-elements-1.js |
| bindPress | 2100 | 26 | — | 0080-elements-1.js |
| openVarPop | 2129 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2143 | 1 | — | 0080-elements-1.js |
| symPage | 2147 | 23 | — | 0080-elements-1.js |
| symFields | 2171 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2188 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2234 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2257 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2258 | 12 | — | 0080-elements-1.js |
| foldKeys | 2277 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2293 | 35 | — | 0080-elements-1.js |
| setPage | 2328 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2341 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2354 | 9 | — | 0080-elements-1.js |
| progOn | 2374 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2375 | 4 | — | 0080-elements-1.js |
| progType | 2380 | 7 | — | 0080-elements-1.js |
| progInt | 2388 | 5 | — | 0080-elements-1.js |
| progParts | 2393 | 11 | — | 0080-elements-1.js |
| progBand | 2405 | 10 | progEl | 0080-elements-1.js |
| progSave | 2415 | 1 | — | 0080-elements-1.js |
| rpnClean | 2431 | 10 | — | 0080-elements-1.js |
| rpnItem | 2442 | 8 | — | 0080-elements-1.js |
| rpnLine | 2451 | 1 | — | 0080-elements-1.js |
| rpnFill | 2453 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2460 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2467 | 1 | — | 0080-elements-1.js |
| rpnSave | 2469 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2470 | 1 | — | 0080-elements-1.js |
| rpnKey | 2474 | 7 | — | 0080-elements-1.js |
| rpnArg | 2484 | 14 | — | 0080-elements-1.js |
| rpnWork | 2501 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2511 | 1 | — | 0080-elements-1.js |
| rpnTake | 2512 | 15 | — | 0080-elements-1.js |
| rpnOp | 2527 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2552 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2563 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2574 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2580 | 7 | — | 0080-elements-1.js |
| rpnShown | 2591 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2604 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2635 | 6 | — | 0080-elements-1.js |
| progRefresh | 2642 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2647 | 37 | — | 0080-elements-1.js |
| offerUndo | 2693 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2698 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2716 | 8 | — | 0080-elements-1.js |
| tgt | 2728 | 1 | — | 0080-elements-1.js |
| targetChanged | 2729 | 1 | — | 0080-elements-1.js |
| boxSelected | 2731 | 1 | — | 0080-elements-1.js |
| insert | 2732 | 32 | — | 0080-elements-1.js |
| naturalKey | 2769 | 17 | — | 0080-elements-1.js |
| naturalMove | 2788 | 11 | — | 0080-elements-1.js |
| mlOn | 2806 | 1 | — | 0080-elements-1.js |
| mlSetup | 2817 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2846 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2848 | 1 | — | 0080-elements-1.js |
| mlFromField | 2851 | 12 | — | 0080-elements-1.js |
| mlChanged | 2864 | 12 | — | 0080-elements-1.js |
| mlWords | 2877 | 5 | — | 0080-elements-1.js |
| mlTeX | 2887 | 15 | — | 0080-elements-1.js |
| mlInsert | 2903 | 11 | — | 0080-elements-1.js |
| mlAction | 2915 | 9 | — | 0080-elements-1.js |
| action | 2924 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3014 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3132 | 14 | — | 0080-elements-1.js |
| autosize | 3146 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3168 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3175 | 15 | — | 0080-elements-1.js |
| revealX | 3190 | 15 | — | 0080-elements-1.js |
| focusExpr | 3205 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3223 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3263 | 1 | — | 0086-key-modes.js |
| kmParen | 3265 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3271 | 5 | — | 0086-key-modes.js |
| kmPlace | 3278 | 4 | — | 0086-key-modes.js |
| kmBuild | 3282 | 15 | — | 0086-key-modes.js |
| kmSet | 3297 | 4 | — | 0086-key-modes.js |
| kmSync | 3302 | 18 | — | 0086-key-modes.js |
| kmLeave | 3321 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3325 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3343 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3354 | 6 | — | 0090-elements-2.js |
| normalizeField | 3360 | 7 | — | 0090-elements-2.js |
| noteField | 3377 | 9 | — | 0090-elements-2.js |
| stepField | 3386 | 13 | — | 0090-elements-2.js |
| syncTyping | 3401 | 1 | — | 0090-elements-2.js |
| exprChanged | 3402 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3423 | 1 | — | 0090-elements-2.js |
| asRead | 3424 | 1 | — | 0090-elements-2.js |
| treeProblem | 3426 | 16 | — | 0090-elements-2.js |
| isOpen | 3443 | 1 | — | 0090-elements-2.js |
| updateMathView | 3447 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3477 | 8 | — | 0090-elements-2.js |
| mathMarks | 3488 | 9 | — | 0090-elements-2.js |
| naturalSource | 3500 | 8 | — | 0090-elements-2.js |
| revealAt | 3508 | 10 | — | 0090-elements-2.js |
| revealIn | 3519 | 5 | — | 0090-elements-2.js |
| inputNotes | 3556 | 74 | — | 0090-elements-2.js |
| withNotes | 3632 | 10 | — | 0090-elements-2.js |
| previewFor | 3644 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3669 | 9 | — | 0090-elements-2.js |
| previewRefs | 3681 | 9 | — | 0090-elements-2.js |
| runPreview | 3690 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3727 | 16 | — | 0090-elements-2.js |
| shownText | 3744 | 6 | — | 0090-elements-2.js |
| displayResult | 3750 | 6 | — | 0090-elements-2.js |
| copyResultText | 3758 | 5 | — | 0090-elements-2.js |
| latexOf | 3766 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3800 | 20 | — | 0090-elements-2.js |
| ungroupText | 3822 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3828 | 4 | — | 0090-elements-2.js |
| resultText | 3832 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3843 | 40 | — | 0090-elements-2.js |
| supText | 3896 | 1 | — | 0090-elements-2.js |
| topApprox | 3898 | 13 | — | 0090-elements-2.js |
| resultLines | 3912 | 7 | — | 0090-elements-2.js |
| hasUnits | 3920 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3926 | 7 | — | 0090-elements-2.js |
| numberNodes | 3936 | 41 | — | 0090-elements-2.js |
| plainInto | 3978 | 14 | — | 0090-elements-2.js |
| groupText | 3998 | 14 | — | 0090-elements-2.js |
| mathWords | 4016 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4080 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4111 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4148 | 7 | — | 0090-elements-2.js |
| showResult | 4155 | 20 | — | 0090-elements-2.js |
| showReply | 4175 | 1 | — | 0090-elements-2.js |
| fitLines | 4178 | 33 | — | 0090-elements-2.js |
| isMathWord | 4214 | 1 | — | 0090-elements-2.js |
| mathResult | 4217 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4357 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4358 | 6 | — | 0090-elements-2.js |
| localMessage | 4364 | 13 | — | 0090-elements-2.js |
| sayable | 4385 | 1 | — | 0090-elements-2.js |
| POLE | 4386 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4387 | 1 | — | 0090-elements-2.js |
| typedCall | 4389 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4393 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4404 | 1 | — | 0100-giac-1.js |
| casKind | 4408 | 4 | — | 0100-giac-1.js |
| lateReply | 4412 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4414 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4425 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4426 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4436 | 7 | — | 0100-giac-1.js |
| casHint | 4444 | 13 | — | 0100-giac-1.js |
| casLoad | 4460 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4464 | 9 | — | 0100-giac-1.js |
| casFailText | 4475 | 1 | — | 0100-giac-1.js |
| casPlain | 4482 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4483 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4488 | 6 | — | 0100-giac-1.js |
| casChecks | 4497 | 1 | — | 0100-giac-1.js |
| casSame | 4498 | 1 | — | 0100-giac-1.js |
| casClose | 4498 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4499 | 1 | — | 0100-giac-1.js |
| casCheck | 4499 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4506 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4536 | 21 | — | 0100-giac-1.js |
| casAngled | 4562 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4568 | 12 | — | 0100-giac-1.js |
| casSigned | 4583 | 9 | — | 0100-giac-1.js |
| casTry | 4593 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4739 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4762 | 64 | — | 0100-giac-1.js |
| whyNone | 4827 | 6 | — | 0100-giac-1.js |
| topArgs | 4834 | 10 | — | 0100-giac-1.js |
| orderNote | 4846 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4849 | 1 | — | 0100-giac-1.js |
| engineForm | 4850 | 1 | — | 0100-giac-1.js |
| exactAgain | 4861 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4872 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4910 | 15 | — | 0100-giac-1.js |
| quantityName | 4925 | 1 | — | 0100-giac-1.js |
| dimText | 4927 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4939 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4944 | 25 | — | 0100-giac-1.js |
| showPreview | 4977 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4989 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4990 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4991 | 36 | — | 0100-giac-1.js |
| inchHint | 5030 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5041 | 1 | — | 0100-giac-1.js |
| symbolNote | 5044 | 20 | — | 0100-giac-1.js |
| inchNote | 5064 | 11 | — | 0100-giac-1.js |
| cutMessage | 5076 | 6 | — | 0100-giac-1.js |
| commit | 5095 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5111 | 3 | — | 0100-giac-1.js |
| commitWork | 5114 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5393 | 1 | — | 0100-giac-1.js |
| keptStale | 5394 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5396 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5400 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5407 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5453 | 19 | — | 0100-giac-1.js |
| releaseKept | 5474 | 31 | kept | 0100-giac-1.js |
| keptCut | 5511 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5562 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5586 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5596 | 16 | — | 0100-giac-1.js |
| definitionMade | 5612 | 24 | — | 0100-giac-1.js |
| setInput | 5636 | 11 | — | 0100-giac-1.js |
| hasAns | 5653 | 1 | — | 0110-giac-2.js |
| ansResolved | 5654 | 14 | — | 0110-giac-2.js |
| ansAgain | 5673 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5697 | 7 | — | 0110-giac-2.js |
| announce | 5729 | 7 | — | 0110-giac-2.js |
| formBoxes | 5762 | 1 | — | 0110-giac-2.js |
| cfRow | 5764 | 1 | — | 0110-giac-2.js |
| cfCol | 5765 | 1 | — | 0110-giac-2.js |
| cfOp | 5766 | 1 | — | 0110-giac-2.js |
| cfBig | 5767 | 1 | — | 0110-giac-2.js |
| cfT | 5768 | 1 | — | 0110-giac-2.js |
| cfLbl | 5769 | 1 | — | 0110-giac-2.js |
| textWidth | 5869 | 1 | — | 0110-giac-2.js |
| cfTeX | 5871 | 1 | — | 0110-giac-2.js |
| renderTeX | 5872 | 4 | — | 0110-giac-2.js |
| scanBox | 5880 | 11 | — | 0110-giac-2.js |
| boxText | 5892 | 5 | — | 0110-giac-2.js |
| isName | 5897 | 1 | — | 0110-giac-2.js |
| asUnknown | 5900 | 5 | — | 0110-giac-2.js |
| formUnknown | 5908 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5910 | 9 | — | 0110-giac-2.js |
| formVar | 5920 | 5 | — | 0110-giac-2.js |
| formValue | 5925 | 10 | — | 0110-giac-2.js |
| eqNames | 5936 | 4 | — | 0110-giac-2.js |
| countEq | 5940 | 1 | — | 0110-giac-2.js |
| formProblems | 5942 | 36 | — | 0110-giac-2.js |
| formMissing | 5979 | 9 | — | 0110-giac-2.js |
| openForm | 5989 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6112 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6174 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6198 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6248 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6252 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6287 | 7 | — | 0110-giac-2.js |
| showCellPos | 6294 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6299 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6327 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6337 | 1 | — | 0110-giac-2.js |
| buildEquations | 6338 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6372 | 2 | — | 0110-giac-2.js |
| removeEquation | 6374 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6385 | 6 | — | 0110-giac-2.js |
| eqSide | 6392 | 5 | — | 0110-giac-2.js |
| solveExpr | 6397 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6411 | 4 | — | 0110-giac-2.js |
| closeForm | 6415 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6427 | 4 | — | 0110-giac-2.js |
| focusBox | 6434 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6443 | 11 | — | 0110-giac-2.js |
| formEnter | 6457 | 17 | — | 0110-giac-2.js |
| formChanged | 6474 | 68 | — | 0110-giac-2.js |
| revealResult | 6546 | 14 | — | 0110-giac-2.js |
| formInsert | 6561 | 17 | — | 0110-giac-2.js |
| formCalculate | 6578 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6611 | 8 | — | 0110-giac-2.js |
| formRestore | 6619 | 8 | — | 0110-giac-2.js |
| formRemember | 6628 | 19 | — | 0110-giac-2.js |
| keepDraft | 6650 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6655 | 5 | — | 0110-giac-2.js |
| formStep | 6661 | 14 | — | 0110-giac-2.js |
| formClear | 6675 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6686 | 23 | — | 0110-giac-2.js |
| matrixCells | 6710 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6720 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6733 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6750 | 11 | — | 0110-giac-2.js |
| pasteValue | 6763 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6771 | 10 | — | 0110-giac-2.js |
| pastedValues | 6782 | 12 | — | 0110-giac-2.js |
| pasteText | 6796 | 6 | — | 0110-giac-2.js |
| clipApi | 6805 | 1 | — | 0110-giac-2.js |
| clipShow | 6808 | 4 | — | 0110-giac-2.js |
| clipLook | 6812 | 8 | — | 0110-giac-2.js |
| clipPaste | 6820 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6833 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6900 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6909 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6938 | 27 | — | 0110-giac-2.js |
| parseBlock | 6965 | 17 | — | 0110-giac-2.js |
| formPaste | 6982 | 42 | — | 0110-giac-2.js |
| splitTop | 7026 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7037 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7080 | 9 | — | 0110-giac-2.js |
| hasX | 7095 | 1 | — | 0110-giac-2.js |
| r6 | 7096 | 1 | — | 0110-giac-2.js |
| eqVars | 7097 | 4 | — | 0110-giac-2.js |
| formGraphable | 7101 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7121 | 12 | — | 0110-giac-2.js |
| around | 7133 | 1 | — | 0110-giac-2.js |
| pairText | 7134 | 1 | — | 0110-giac-2.js |
| formGraph | 7135 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7219 | 11 | — | 0120-giac-3.js |
| plotSystem | 7231 | 15 | — | 0120-giac-3.js |
| matrixRows | 7257 | 15 | — | 0120-giac-3.js |
| graphRoute | 7272 | 39 | — | 0120-giac-3.js |
| graphOf | 7311 | 23 | — | 0120-giac-3.js |
| graphLabel | 7335 | 2 | — | 0120-giac-3.js |
| plottable | 7342 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7351 | 1 | — | 0120-giac-3.js |
| beforeClose | 7353 | 4 | — | 0120-giac-3.js |
| selectBox | 7359 | 17 | — | 0120-giac-3.js |
| firstPart | 7378 | 1 | — | 0120-giac-3.js |
| referenceParts | 7392 | 1 | — | 0120-giac-3.js |
| referenceText | 7393 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7394 | 1 | — | 0120-giac-3.js |
| lineRefs | 7396 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7397 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7424 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7431 | 20 | — | 0120-giac-3.js |
| putAns | 7454 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7465 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7467 | 1 | — | 0120-giac-3.js |
| rowValue | 7498 | 8 | — | 0120-giac-3.js |
| insertText | 7509 | 1 | — | 0120-giac-3.js |
| wrapValue | 7510 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7513 | 7 | — | 0120-giac-3.js |
| roundHowText | 7521 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7527 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7533 | 1 | — | 0120-giac-3.js |
| sureZeros | 7538 | 5 | — | 0120-giac-3.js |
| farFrom | 7544 | 8 | — | 0120-giac-3.js |
| halfUlp | 7553 | 1 | — | 0120-giac-3.js |
| keptValue | 7561 | 7 | — | 0120-giac-3.js |
| applyUnc | 7570 | 1 | — | 0120-giac-3.js |
| settlePM | 7575 | 1 | — | 0120-giac-3.js |
| settleUnc | 7580 | 22 | — | 0120-giac-3.js |
| pmRight | 7619 | 1 | — | 0120-giac-3.js |
| lossKind | 7620 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7635 | 1 | — | 0120-giac-3.js |
| lossFound | 7638 | 18 | — | 0120-giac-3.js |
| settleLoss | 7658 | 34 | — | 0120-giac-3.js |
| lossPreview | 7694 | 6 | — | 0120-giac-3.js |
| decParts | 7702 | 1 | — | 0120-giac-3.js |
| sigDigits | 7704 | 1 | — | 0120-giac-3.js |
| roundSig | 7706 | 1 | — | 0120-giac-3.js |
| decAgree | 7708 | 1 | — | 0120-giac-3.js |
| curPrecision | 7710 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7714 | 1 | — | 0120-giac-3.js |
| ansBack | 7730 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7748 | 1 | — | 0120-giac-3.js |
| bigGet | 7754 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7757 | 1 | — | 0120-giac-3.js |
| bigTried | 7758 | 1 | — | 0120-giac-3.js |
| hpGet | 7759 | 1 | — | 0120-giac-3.js |
| selUnc | 7763 | 5 | — | 0120-giac-3.js |
| lineUsable | 7769 | 1 | — | 0120-giac-3.js |
| refApprox | 7771 | 6 | — | 0120-giac-3.js |
| refineRefs | 7781 | 36 | — | 0120-giac-3.js |
| askExact | 7823 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7831 | 10 | — | 0120-giac-3.js |
| knowSure | 7843 | 26 | — | 0120-giac-3.js |
| sureRefs | 7870 | 1 | — | 0120-giac-3.js |
| lineAgain | 7876 | 1 | — | 0120-giac-3.js |
| ungrouped | 7877 | 1 | — | 0120-giac-3.js |
| bigExact | 7878 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7919 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7931 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7937 | 4 | — | 0120-giac-3.js |
| insertResult | 7942 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7980 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7989 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7991 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7997 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7998 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8006 | 1 | — | 0120-giac-3.js |
| renderHistory | 8014 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8053 | 4 | — | 0120-giac-3.js |
| drawOlder | 8057 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8072 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8076 | 12 | — | 0120-giac-3.js |
| historyItem | 8089 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8152 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8178 | 16 | — | 0120-giac-3.js |
| oneItems | 8200 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8201 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8202 | 11 | — | 0120-giac-3.js |
| oneLines | 8213 | 14 | — | 0120-giac-3.js |
| edgeFade | 8229 | 6 | — | 0120-giac-3.js |
| fadeSel | 8239 | 1 | — | 0120-giac-3.js |
| fadesIn | 8240 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8253 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8262 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8292 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8343 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8344 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8352 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8387 | 1 | — | 0120-giac-3.js |
| historyMenu | 8388 | 93 | — | 0120-giac-3.js |
| functionOfX | 8484 | 8 | — | 0120-giac-3.js |
| outerParens | 8493 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8512 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8571 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8581 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8591 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8604 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8608 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8620 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8622 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8635 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8638 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8658 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8664 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8665 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8672 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8702 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8703 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8707 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8725 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8843 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8890 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9076 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9138 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9170 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9191 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10305 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10319 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10322 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10328 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10329 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10346 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10350 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10351 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10363 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10373 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10435 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10475 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10604 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10646 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10653 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10654 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10666 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10667 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10668 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10669 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10675 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10701 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10709 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10775 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10817 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10826 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10835 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10844 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10854 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10868 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10884 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10889 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10901 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10902 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10904 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10907 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10913 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10926 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10927 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10929 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10936 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10954 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10965 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10970 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10984 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10999 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11013 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11014 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11063 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11065 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11108 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11126 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11134 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11155 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11156 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11168 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11184 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11218 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11232 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11239 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11240 | 7 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11250 | 157 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11408 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11418 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11436 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11445 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11466 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11472 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11493 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11499 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11509 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11524 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11556 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11561 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11600 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11630 | 4 | — | 0150-a-line-of-the.js |
| layers | 11634 | 17 | — | 0150-a-line-of-the.js |
| panel | 11653 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11698 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11771 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11779 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11800 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11805 | 14 | — | 0160-examples.js |
| runStarter | 11819 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11829 | 1 | — | 0160-examples.js |
| useExample | 11971 | 5 | — | 0160-examples.js |
| openExamples | 11976 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12010 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12050 | 7 | — | 0170-catalogs.js |
| catName | 12094 | 1 | — | 0170-catalogs.js |
| openCatalog | 12213 | 73 | — | 0170-catalogs.js |
| localName | 12291 | 6 | — | 0170-catalogs.js |
| catalogRow | 12297 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12338 | 11 | — | 0170-catalogs.js |
| useItem | 12349 | 5 | — | 0170-catalogs.js |
| unitText | 12391 | 5 | — | 0170-catalogs.js |
| loadSugData | 12396 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12403 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12431 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12447 | 15 | — | 0170-catalogs.js |
| unitsIn | 12464 | 14 | — | 0170-catalogs.js |
| unitNote | 12478 | 1 | — | 0170-catalogs.js |
| conversionChips | 12513 | 13 | — | 0170-catalogs.js |
| nameChips | 12528 | 40 | — | 0170-catalogs.js |
| unitCategory | 12569 | 4 | — | 0170-catalogs.js |
| showSuggest | 12573 | 11 | — | 0170-catalogs.js |
| applySuggest | 12585 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12606 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12648 | 62 | — | 0170-catalogs.js |
| argContext | 12716 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12734 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12770 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12798 | 1 | — | 0180-plot.js |
| topParts | 12800 | 12 | — | 0180-plot.js |
| topEquals | 12813 | 9 | — | 0180-plot.js |
| polarText | 12823 | 1 | — | 0180-plot.js |
| lineItems | 12825 | 28 | — | 0180-plot.js |
| equal2dKey | 12857 | 1 | — | 0180-plot.js |
| equal2dFor | 12858 | 9 | — | 0180-plot.js |
| plotItems | 12867 | 7 | — | 0180-plot.js |
| itemDefines | 12877 | 1 | — | 0180-plot.js |
| boxKind | 12892 | 1 | — | 0180-plot.js |
| tRange | 12894 | 1 | — | 0180-plot.js |
| sampleCurve | 12896 | 27 | — | 0180-plot.js |
| marchCells | 12925 | 48 | — | 0180-plot.js |
| gridAxis | 12973 | 1 | — | 0180-plot.js |
| computeImplicit | 12975 | 50 | — | 0180-plot.js |
| implicitWindow | 13026 | 8 | — | 0180-plot.js |
| shownExpr | 13037 | 1 | — | 0180-plot.js |
| setItems | 13038 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13078 | 1 | — | 0190-sliders.js |
| sliderLetters | 13080 | 10 | — | 0190-sliders.js |
| withSliders | 13091 | 8 | — | 0190-sliders.js |
| sliderOf | 13102 | 9 | — | 0190-sliders.js |
| sliderSet | 13111 | 5 | — | 0190-sliders.js |
| sliderValues | 13116 | 5 | — | 0190-sliders.js |
| sliderShown | 13121 | 1 | — | 0190-sliders.js |
| sliderBox | 13124 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13252 | 22 | — | 0190-sliders.js |
| sliderGif | 13276 | 39 | — | 0190-sliders.js |
| frameWithBand | 13316 | 12 | — | 0190-sliders.js |
| closedCurve | 13330 | 6 | — | 0190-sliders.js |
| selfCrossings | 13342 | 35 | — | 0190-sliders.js |
| crossesItself | 13377 | 38 | — | 0190-sliders.js |
| overlapShare | 13418 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13454 | 1 | — | 0190-sliders.js |
| curveValue | 13455 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13471 | 23 | — | 0190-sliders.js |
| computeCurves | 13494 | 12 | — | 0190-sliders.js |
| curvesBox | 13507 | 8 | — | 0190-sliders.js |
| drawCurves | 13515 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13535 | 10 | — | 0190-sliders.js |
| openPlot | 13545 | 207 | — | 0190-sliders.js |
| openPlotWith | 13760 | 30 | — | 0190-sliders.js |
| askEngine | 13795 | 4 | — | 0190-sliders.js |
| askNumber | 13804 | 4 | — | 0190-sliders.js |
| askText | 13810 | 1 | — | 0190-sliders.js |
| withoutC | 13814 | 8 | — | 0190-sliders.js |
| applyPending | 13823 | 45 | — | 0190-sliders.js |
| compute | 13868 | 98 | — | 0190-sliders.js |
| autoView | 13966 | 50 | — | 0190-sliders.js |
| ctlRoom | 14017 | 4 | — | 0190-sliders.js |
| withoutRoom | 14022 | 5 | — | 0190-sliders.js |
| gifRoom | 14028 | 5 | — | 0190-sliders.js |
| niceStep | 14033 | 6 | — | 0190-sliders.js |
| fmt | 14040 | 7 | — | 0190-sliders.js |
| gridValues | 14049 | 8 | — | 0190-sliders.js |
| viewOk | 14058 | 4 | — | 0190-sliders.js |
| draw | 14062 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14173 | 27 | — | 0190-sliders.js |
| shortValue | 14202 | 10 | — | 0190-sliders.js |
| zoom | 14212 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14243 | 134 | — | 0190-sliders.js |
| showPoint | 14377 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14403 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14451 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14452 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14457 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14473 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14477 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14478 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14493 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14522 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14532 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14553 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14609 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14610 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14612 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14616 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14627 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14638 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14648 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14674 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14690 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14711 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14718 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14725 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14744 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14762 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14764 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14777 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14804 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14806 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14811 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14824 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14832 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14834 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14854 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14877 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14883 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14890 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14909 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14940 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14952 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14965 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14967 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14972 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14978 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14979 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14981 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14982 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14989 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15000 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15028 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15096 | 62 | — | 0230-area.js |
| syncAreaBox | 15159 | 8 | — | 0230-area.js |
| setAreaOpen | 15169 | 11 | — | 0230-area.js |
| revToggled | 15182 | 11 | — | 0230-area.js |
| revFailed | 15201 | 6 | — | 0230-area.js |
| revLit | 15207 | 1 | — | 0230-area.js |
| revTo3d | 15208 | 25 | — | 0230-area.js |
| revHint | 15235 | 13 | — | 0230-area.js |
| revReady | 15250 | 7 | — | 0230-area.js |
| buildShapes | 15261 | 27 | — | 0230-area.js |
| buildShapes2d | 15288 | 1 | — | 0230-area.js |
| drawShape2d | 15291 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15303 | 23 | — | 0230-area.js |
| areaG | 15326 | 1 | — | 0230-area.js |
| areaTyped | 15330 | 1 | — | 0230-area.js |
| areaPairChanged | 15331 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15403 | 16 | — | 0230-area.js |
| findCrossings | 15423 | 35 | — | 0230-area.js |
| crossingsOver | 15461 | 12 | — | 0230-area.js |
| niceNumber | 15475 | 14 | — | 0230-area.js |
| short | 15489 | 1 | — | 0230-area.js |
| splitRoots | 15491 | 8 | — | 0230-area.js |
| computeArea | 15502 | 11 | — | 0230-area.js |
| areaNotDrawn | 15514 | 10 | — | 0230-area.js |
| areaKey | 15525 | 4 | — | 0230-area.js |
| showAreaMode | 15529 | 7 | — | 0230-area.js |
| setAreaMode | 15536 | 11 | — | 0230-area.js |
| revealArea | 15548 | 9 | — | 0230-area.js |
| computeAreaOnly | 15558 | 75 | — | 0230-area.js |
| seriesY | 15635 | 11 | — | 0230-area.js |
| drawArea | 15646 | 88 | — | 0230-area.js |
| fmtK | 15735 | 5 | — | 0230-area.js |
| revState | 15741 | 4 | — | 0230-area.js |
| revUndoable | 15745 | 12 | — | 0230-area.js |
| revRestore | 15757 | 7 | — | 0230-area.js |
| revOpen | 15765 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15784 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15785 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15787 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15792 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15804 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15807 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15822 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15856 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15863 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15871 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15892 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15902 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15906 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15961 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15963 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16101 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16128 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16211 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16357 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16389 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16402 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16418 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16419 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16421 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16433 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16446 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16453 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16457 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16468 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16674 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16691 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16856 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16874 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16877 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16901 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16921 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16928 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16953 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16966 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17032 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17145 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17180 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17193 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17223 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17245 | 1 | — | 0260-volume.js |
| shapeTo3d | 17247 | 7 | — | 0260-volume.js |
| buildVolume3d | 17254 | 143 | — | 0260-volume.js |
| volumeAuto | 17399 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17411 | 6 | — | 0260-volume.js |
| drawSphere | 17419 | 26 | — | 0260-volume.js |
| clearVolume | 17446 | 8 | — | 0260-volume.js |
| setVolumeShade | 17456 | 15 | — | 0260-volume.js |
| solidNow | 17479 | 7 | — | 0260-volume.js |
| showSolidValues | 17486 | 17 | — | 0260-volume.js |
| solidRefresh | 17504 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17509 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17516 | 30 | — | 0260-volume.js |
| volumeSetup | 17547 | 10 | — | 0260-volume.js |
| realRegion | 17567 | 10 | — | 0260-volume.js |
| findRealRegion | 17577 | 58 | — | 0260-volume.js |
| signChanges | 17636 | 9 | — | 0260-volume.js |
| polar | 17645 | 1 | — | 0260-volume.js |
| regionExpr | 17648 | 6 | — | 0260-volume.js |
| regionNumeric | 17656 | 10 | — | 0260-volume.js |
| regionDigits | 17667 | 1 | — | 0260-volume.js |
| regionExact | 17673 | 1 | — | 0260-volume.js |
| regionIntegral | 17676 | 9 | — | 0260-volume.js |
| aboutValue | 17686 | 1 | — | 0260-volume.js |
| computeVolume | 17689 | 32 | — | 0260-volume.js |
| encOffer | 17724 | 9 | — | 0260-volume.js |
| computeSurface | 17735 | 64 | — | 0260-volume.js |
| encD | 17822 | 1 | — | 0260-volume.js |
| encGrid | 17824 | 5 | — | 0260-volume.js |
| encParts | 17830 | 22 | — | 0260-volume.js |
| encEdge | 17854 | 14 | — | 0260-volume.js |
| nearSimples | 17869 | 12 | — | 0260-volume.js |
| nearSimple | 17881 | 1 | — | 0260-volume.js |
| shiftSq | 17883 | 1 | — | 0260-volume.js |
| encValues | 17885 | 1 | — | 0260-volume.js |
| encRound | 17887 | 39 | — | 0260-volume.js |
| encRect | 17928 | 33 | — | 0260-volume.js |
| encSum | 17963 | 28 | — | 0260-volume.js |
| encNumeric | 17993 | 6 | — | 0260-volume.js |
| encText | 18000 | 12 | — | 0260-volume.js |
| encExpr | 18014 | 13 | — | 0260-volume.js |
| encIntegral | 18029 | 20 | — | 0260-volume.js |
| encRegion | 18052 | 34 | — | 0260-volume.js |
| computeEnclosed | 18087 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18177 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18178 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18191 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18203 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18224 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18226 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18326 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18399 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18416 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18416 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18418 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18425 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18440 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18448 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18454 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18488 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18498 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18510 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18594 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18600 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18609 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18681 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18683 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18692 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18717 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18748 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18814 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18834 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18847 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18858 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18859 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18865 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18915 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18916 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18922 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18946 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18955 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18986 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18993 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18996 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19003 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19021 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19025 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19049 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19056 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19061 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19062 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19246 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19259 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19309 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19317 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19333 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19367 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19385 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19386 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19393 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19399 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19411 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19416 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19431 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19450 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19471 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19521 | 10 | — | 0290-3d-plot-1.js |
| labText | 19532 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19535 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19536 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19547 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19562 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19567 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19586 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19601 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19630 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19632 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19634 | 1 | — | 0290-3d-plot-1.js |
| digits | 19636 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19646 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19650 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19657 | 29 | — | 0290-3d-plot-1.js |
| digText | 19687 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19696 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19698 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19700 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19704 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19716 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19796 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19805 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19821 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19828 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20001 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20028 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20057 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20078 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20090 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20103 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20116 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20174 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20177 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20206 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20284 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20315 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20356 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20401 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20408 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20414 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20423 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20428 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20434 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20435 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20436 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20440 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20441 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20442 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20450 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20502 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20526 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20583 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20613 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20644 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20668 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20675 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20730 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20737 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20948 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20967 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21010 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21013 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21014 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21016 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21020 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21026 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21141 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21190 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21210 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21345 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21358 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21415 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21536 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21701 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21744 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21944 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21965 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21967 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21978 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21997 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22028 | 1 | — | 0310-3d-plot-3.js |
| pp | 22030 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22033 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22040 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22050 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22057 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22095 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22135 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22143 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22150 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22180 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22182 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22189 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22206 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22220 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22295 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22410 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22480 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22509 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22562 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22587 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22646 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22658 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22910 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22914 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23697 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23710 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23731 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23762 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23982 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23983 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23985 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23994 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23995 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23997 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24000 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24001 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24007 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24018 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24019 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24032 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24065 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24079 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24099 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24122 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24146 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24167 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24182 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24202 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24228 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24238 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24262 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24275 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24301 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24838 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24844 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24846 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24865 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24923 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24927 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24933 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24941 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24953 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25159 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25162 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25165 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25166 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25167 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25193 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25200 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25212 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25221 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25241 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25264 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25270 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25274 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25293 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25331 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25375 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25409 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25411 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25412 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25418 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25420 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25432 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25445 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25457 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25468 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25487 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25500 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25522 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25529 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25541 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25546 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25591 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25619 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25634 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25671 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25739 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25959 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25984 | 14 | — | 0380-user-definitions.js |
| noteNames | 25999 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26018 | 8 | — | 0380-user-definitions.js |
| noArgument | 26027 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26028 | 27 | — | 0380-user-definitions.js |
| renameDef | 26059 | 9 | — | 0380-user-definitions.js |
| defsNow | 26069 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26075 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26091 | 1 | — | 0380-user-definitions.js |
| openDefs | 26092 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26236 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26244 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26263 | 9 | — | 0390-exchange-rates.js |
| openRates | 26272 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26306 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26316 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26317 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26326 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26337 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26347 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26391 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26412 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26424 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26437 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26450 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26451 | 28 | — | 0400-history-search-selection.js |
| selKey | 26484 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26485 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26509 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26534 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26542 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26571 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26579 | 12 | — | 0400-history-search-selection.js |
| selMore | 26591 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26664 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26669 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26681 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26682 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26698 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26707 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26732 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26757 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26771 | 7 | — | 0410-memory-keys.js |
| showMemory | 26778 | 9 | — | 0410-memory-keys.js |
| memOp | 26793 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26810 | 3 | — | 0410-memory-keys.js |
| memAdd | 26813 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26872 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26877 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26894 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26904 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26910 | 5 | — | 0420-what-is-new.js |
| closeNews | 26917 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26918 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26969 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26992 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26993 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26996 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27007 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27009 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27038 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27048 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27053 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27062 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27112 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27114 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27130 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27139 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27148 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27166 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27188 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27206 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27215 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27232 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27235 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27241 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27250 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27260 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27271 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27295 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27316 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27317 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27331 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27337 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27343 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27358 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27462 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27469 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27497 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27503 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27512 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27519 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27526 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27528 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27534 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27539 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27544 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27545 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27546 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27555 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27560 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27571 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27578 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27602 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27605 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27622 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27653 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27660 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27663 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27666 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27670 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27681 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27700 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27919 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27937 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27939 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27947 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27950 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27959 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27966 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27973 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28001 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28002 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28006 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28018 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28032 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28094 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28127 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28215 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28228 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28261 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28325 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28327 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28365 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28372 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28374 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28375 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28377 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28377 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28379 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28381 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28384 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28388 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28390 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28391 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28392 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28394 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28396 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28409 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28413 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28414 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28418 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28477 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28487 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28497 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28595 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28669 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28718 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28792 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28832 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28838 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28896 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28903 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28905 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28925 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28926 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28927 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28929 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28932 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28933 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28979 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28994 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28998 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29004 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29010 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29056 | 1 | — | 0450-conversion.js |
| fuelFrom | 29057 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29060 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29079 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29081 | 5 | — | 0460-statistics-1.js |
| statNum | 29087 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29102 | 5 | — | 0460-statistics-1.js |
| statVal | 29111 | 4 | — | 0460-statistics-1.js |
| statPlain | 29123 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29134 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29146 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29158 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29171 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29178 | 4 | — | 0460-statistics-1.js |
| statMedian | 29188 | 1 | — | 0460-statistics-1.js |
| statSum | 29192 | 5 | — | 0460-statistics-1.js |
| statOne | 29198 | 17 | — | 0460-statistics-1.js |
| allSame | 29218 | 1 | — | 0460-statistics-1.js |
| statLine | 29221 | 17 | — | 0460-statistics-1.js |
| statR2 | 29240 | 10 | — | 0460-statistics-1.js |
| statModels | 29251 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29370 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29383 | 20 | — | 0460-statistics-1.js |
| slipKey | 29431 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29433 | 155 | — | 0460-statistics-1.js |
| importDecode | 29603 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29620 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29641 | 7 | — | 0460-statistics-1.js |
| importParse | 29649 | 33 | — | 0460-statistics-1.js |
| importFailText | 29682 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29693 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29708 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29783 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29807 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29813 | 2 | — | 0460-statistics-1.js |
| noteWord | 29817 | 1 | — | 0460-statistics-1.js |
| noteUses | 29819 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29833 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30507 | 9 | — | 0460-statistics-1.js |
| DISTS | 30517 | 7 | — | 0460-statistics-1.js |
| distCheck | 30526 | 7 | — | 0460-statistics-1.js |
| distPdf | 30534 | 14 | — | 0460-statistics-1.js |
| distMoments | 30569 | 7 | — | 0470-statistics-2.js |
| distRange | 30576 | 8 | — | 0470-statistics-2.js |
| distExpr | 30590 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30607 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30650 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30678 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30694 | 8 | — | 0470-statistics-2.js |
| tickNum | 30702 | 1 | — | 0470-statistics-2.js |
| binStep | 30706 | 10 | — | 0470-statistics-2.js |
| statPoly | 30717 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30738 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30740 | 1 | — | 0470-statistics-2.js |
| statsNow | 30746 | 1 | — | 0470-statistics-2.js |
| statsWith | 30753 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30765 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30788 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30802 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31540 | 5 | — | 0470-statistics-2.js |
| convertPane | 31547 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31554 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31966 | 1 | — | 0480-tools-1.js |
| toolMatches | 31967 | 6 | — | 0480-tools-1.js |
| toolTexts | 31978 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31991 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32000 | 4 | — | 0480-tools-1.js |
| toolMoment | 32009 | 1 | — | 0480-tools-1.js |
| toolCopy | 32010 | 1 | — | 0480-tools-1.js |
| toolKeep | 32011 | 1 | — | 0480-tools-1.js |
| toolMemo | 32013 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32014 | 1 | — | 0480-tools-1.js |
| itApi | 32015 | 8 | — | 0480-tools-1.js |
| loadCAD | 32024 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32030 | 4 | — | 0480-tools-1.js |
| cadApi | 32034 | 12 | — | 0480-tools-1.js |
| openCAD | 32046 | 4 | — | 0480-tools-1.js |
| pickCad | 32052 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32077 | 8 | — | 0480-tools-1.js |
| cadArrived | 32085 | 26 | — | 0480-tools-1.js |
| loadAR | 32112 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32115 | 4 | — | 0480-tools-1.js |
| arApi | 32121 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32128 | 3 | — | 0480-tools-1.js |
| loadTech | 32134 | 4 | — | 0480-tools-1.js |
| jsonOf | 32138 | 1 | — | 0480-tools-1.js |
| techApi | 32139 | 23 | — | 0480-tools-1.js |
| openTech | 32162 | 3 | — | 0480-tools-1.js |
| addToolLine | 32167 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32181 | 1 | — | 0480-tools-1.js |
| itKindOf | 32186 | 15 | — | 0480-tools-1.js |
| itWork | 32201 | 4 | — | 0480-tools-1.js |
| itPreview | 32206 | 8 | — | 0480-tools-1.js |
| itCommit | 32215 | 8 | — | 0480-tools-1.js |
| updateItBand | 32226 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32242 | 3 | — | 0480-tools-1.js |
| useTool | 32245 | 11 | — | 0480-tools-1.js |
| toolRow | 32256 | 5 | — | 0480-tools-1.js |
| openTools | 32261 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32327 | 2 | — | 0480-tools-1.js |
| PV | 32330 | 23 | — | 0480-tools-1.js |
| PHYS | 32355 | 144 | — | 0480-tools-1.js |
| sigDigits | 32500 | 8 | — | 0480-tools-1.js |
| sigRound | 32510 | 13 | — | 0480-tools-1.js |
| unitShow | 32524 | 1 | — | 0480-tools-1.js |
| supNum | 32525 | 1 | — | 0480-tools-1.js |
| unitDim | 32528 | 8 | — | 0480-tools-1.js |
| closedExpr | 32539 | 1 | — | 0480-tools-1.js |
| physValue | 32540 | 15 | — | 0480-tools-1.js |
| physParse | 32556 | 6 | — | 0480-tools-1.js |
| physSolve | 32563 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32604 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32805 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32806 | 1 | — | 0480-tools-1.js |
| prRng | 32809 | 5 | — | 0480-tools-1.js |
| prGcd | 32814 | 1 | — | 0480-tools-1.js |
| prQ | 32815 | 1 | — | 0480-tools-1.js |
| prQtext | 32816 | 1 | — | 0480-tools-1.js |
| prPoly | 32819 | 9 | — | 0480-tools-1.js |
| prMake | 32829 | 75 | — | 0480-tools-1.js |
| prSteps | 32905 | 1 | — | 0480-tools-1.js |
| prAsk | 32906 | 6 | — | 0480-tools-1.js |
| prAnswer | 32913 | 8 | — | 0480-tools-1.js |
| prParts | 32922 | 7 | — | 0480-tools-1.js |
| prJudge | 32930 | 23 | — | 0480-tools-1.js |
| prHint | 32954 | 11 | — | 0480-tools-1.js |
| prRedo | 32965 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32966 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32967 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32971 | 2 | — | 0480-tools-1.js |
| prIsIT | 32973 | 1 | — | 0480-tools-1.js |
| prSub | 32974 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32975 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32976 | 76 | — | 0480-tools-1.js |
| prAskIT | 33052 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33078 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33090 | 18 | — | 0480-tools-1.js |
| prHintIT | 33109 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33137 | 32 | — | 0480-tools-1.js |
| itGoName | 33285 | 6 | — | 0490-tools-2.js |
| itGo | 33291 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33296 | 23 | — | 0490-tools-2.js |
| openITIndex | 33319 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33333 | 13 | — | 0490-tools-2.js |
| prPrint | 33346 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33356 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33466 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33550 | 1 | — | 0490-tools-2.js |
| cardOf | 33559 | 1 | — | 0490-tools-2.js |
| levelName | 33560 | 1 | — | 0490-tools-2.js |
| openLearn | 33561 | 30 | — | 0490-tools-2.js |
| cardGraph | 33592 | 34 | — | 0490-tools-2.js |
| cardExample | 33630 | 18 | — | 0490-tools-2.js |
| cardSection | 33648 | 1 | — | 0490-tools-2.js |
| symLearned | 33665 | 1 | — | 0490-tools-2.js |
| symDictInto | 33666 | 26 | — | 0490-tools-2.js |
| symExample | 33696 | 7 | — | 0490-tools-2.js |
| symSlider | 33704 | 25 | — | 0490-tools-2.js |
| openSymCard | 33730 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33757 | 33 | — | 0490-tools-2.js |
| openCard | 33791 | 34 | — | 0490-tools-2.js |
| autoArgs | 33826 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33836 | 27 | — | 0490-tools-2.js |
| keyWhere | 33867 | 8 | — | 0490-tools-2.js |
| howShown | 33875 | 1 | — | 0490-tools-2.js |
| howGo | 33876 | 1 | — | 0490-tools-2.js |
| howRow | 33877 | 9 | — | 0490-tools-2.js |
| cardForLine | 33887 | 24 | — | 0490-tools-2.js |
| cardKeys | 33912 | 1 | — | 0490-tools-2.js |
| cardHow | 33917 | 7 | — | 0490-tools-2.js |
| lsE | 33925 | 1 | — | 0490-tools-2.js |
| lsS | 33926 | 1 | — | 0490-tools-2.js |
| ownText | 33928 | 1 | — | 0490-tools-2.js |
| lessonFill | 33939 | 10 | — | 0490-tools-2.js |
| prHow | 33951 | 1 | — | 0490-tools-2.js |
| unitSheet | 33954 | 10 | — | 0490-tools-2.js |
| newestLine | 33967 | 1 | — | 0490-tools-2.js |
| openToolId | 33968 | 1 | — | 0490-tools-2.js |
| open3dTry | 33969 | 7 | — | 0490-tools-2.js |
| needLine | 33976 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33977 | 36 | — | 0490-tools-2.js |
| openAppCard | 34013 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34032 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34037 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34045 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34057 | 8 | — | 0500-lists.js |
| openLists | 34065 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34075 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34142 | 2 | — | 0510-result-actions.js |
| copyActs | 34144 | 1 | — | 0510-result-actions.js |
| valueSheet | 34145 | 6 | — | 0510-result-actions.js |
| resultSheet | 34159 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34172 | 7 | — | 0510-result-actions.js |
| keepResult | 34186 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34359 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34567 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34607 | 1 | — | 0520-settings.js |
| updateChips | 34608 | 14 | — | 0520-settings.js |
| fitBar | 34628 | 8 | — | 0520-settings.js |
| fitEntry | 34646 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34662 | 10 | — | 0520-settings.js |
| precisionSheet | 34673 | 14 | — | 0520-settings.js |
| cycle | 34687 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34713 | 5 | — | 0530-about.js |
| shareApp | 34719 | 6 | — | 0530-about.js |
| sendFeedback | 34727 | 9 | — | 0530-about.js |
| openAbout | 34736 | 51 | — | 0530-about.js |
| loadLicenses | 34788 | 10 | — | 0530-about.js |
| openLicenses | 34798 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34828 | 1 | — | 0540-pro.js |
| proPrompt | 34834 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34871 | 5 | — | 0540-pro.js |
| openTerms | 34879 | 1 | — | 0540-pro.js |
| cautionLine | 34885 | 4 | — | 0540-pro.js |
| joinSentences | 34890 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34895 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34907 | 1 | — | 0540-pro.js |
| PRO_LINE | 34909 | 24 | — | 0540-pro.js |
| PRO_INFO | 34934 | 32 | — | 0540-pro.js |
| proFeatures | 34970 | 7 | — | 0540-pro.js |
| proIco | 35000 | 6 | — | 0540-pro.js |
| freeFeatures | 35007 | 6 | — | 0540-pro.js |
| openPro | 35013 | 7 | — | 0540-pro.js |
| proStrip | 35024 | 18 | — | 0540-pro.js |
| fillPro | 35042 | 78 | — | 0540-pro.js |
| buyPro | 35120 | 4 | — | 0540-pro.js |
| restorePro | 35124 | 5 | — | 0540-pro.js |
| proChanged | 35130 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35146 | 30 | — | 0550-export.js |
| plainNumber | 35181 | 4 | — | 0550-export.js |
| clearHistImport | 35193 | 4 | histImport | 0550-export.js |
| importHistory | 35197 | 6 | histImport | 0550-export.js |
| csvContext | 35218 | 6 | — | 0550-export.js |
| readContext | 35224 | 13 | — | 0550-export.js |
| mapSnapshot | 35237 | 1 | — | 0550-export.js |
| fitFormOk | 35242 | 1 | — | 0550-export.js |
| histArith | 35243 | 1 | — | 0550-export.js |
| histValueOk | 35244 | 1 | — | 0550-export.js |
| saysExact | 35247 | 1 | — | 0550-export.js |
| keptValueOk | 35248 | 1 | — | 0550-export.js |
| histDec | 35256 | 1 | — | 0550-export.js |
| histKindCell | 35264 | 1 | — | 0550-export.js |
| histValueCell | 35271 | 1 | — | 0550-export.js |
| histSolFits | 35274 | 9 | — | 0550-export.js |
| histValueFits | 35286 | 21 | — | 0550-export.js |
| histToolFromFile | 35311 | 15 | — | 0550-export.js |
| exprForm | 35330 | 1 | — | 0550-export.js |
| histKeyExpr | 35331 | 1 | — | 0550-export.js |
| histFromComma | 35333 | 7 | — | 0550-export.js |
| histFromFile | 35344 | 6 | — | 0550-export.js |
| histExprFromFile | 35353 | 4 | — | 0550-export.js |
| histMinute | 35359 | 1 | — | 0550-export.js |
| histFileSame | 35372 | 23 | — | 0550-export.js |
| histAnswerKey | 35398 | 6 | — | 0550-export.js |
| histSameLine | 35407 | 2 | — | 0550-export.js |
| renumberRead | 35413 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35428 | 6 | — | 0550-export.js |
| parseHistoryFile | 35435 | 91 | — | 0550-export.js |
| histCsvKey | 35551 | 1 | — | 0550-export.js |
| readHistoryFile | 35560 | 85 | histPinned | 0550-export.js |
| historyFileText | 35649 | 1 | — | 0550-export.js |
| exportHistory | 35652 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35683 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35688 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35696 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35706 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35712 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35721 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35739 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35769 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35792 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35799 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35834 | 7 | — | 0570-back-pause.js |
| resetKeys | 35845 | 5 | — | 0570-back-pause.js |
| resetSheet | 35850 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35875 | 12 | — | 0570-back-pause.js |
| undoReady | 35889 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35893 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35895 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35898 | 7 | — | 0570-back-pause.js |
| resetAll | 35905 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35935 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35944 | 23 | — | 0570-back-pause.js |
| defsOf | 35967 | 1 | — | 0570-back-pause.js |
| namesGone | 35969 | 10 | — | 0570-back-pause.js |
| putBackLater | 35982 | 7 | — | 0570-back-pause.js |
| lostSheet | 35991 | 10 | — | 0570-back-pause.js |
| resetUndo | 36001 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36062 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36071 | 4 | — | 0570-back-pause.js |
| plainObj | 36075 | 1 | — | 0570-back-pause.js |
| keptInner | 36077 | 1 | — | 0570-back-pause.js |
| nameOk | 36079 | 1 | — | 0570-back-pause.js |
| textOk | 36080 | 1 | — | 0570-back-pause.js |
| defVarOk | 36081 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36082 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36085 | 2 | — | 0570-back-pause.js |
| backupValue | 36088 | 57 | — | 0570-back-pause.js |
| backupCheck | 36148 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36197 | 4 | — | 0570-back-pause.js |
| utf8Size | 36222 | 10 | — | 0570-back-pause.js |
| megabytes | 36232 | 1 | — | 0570-back-pause.js |
| groupedInt | 36233 | 1 | — | 0570-back-pause.js |
| backupOver | 36235 | 35 | — | 0570-back-pause.js |
| backupData | 36271 | 24 | — | 0570-back-pause.js |
| backupExport | 36295 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36332 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36346 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36364 | 13 | — | 0570-back-pause.js |
| backupArrived | 36378 | 7 | — | 0570-back-pause.js |
| backupSheet | 36386 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36416 | 1 | — | 0570-back-pause.js |
| defineEach | 36418 | 12 | — | 0570-back-pause.js |
| backupApply | 36430 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36481 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36482 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36515 | 3 | — | 0580-boot.js |
| activeSkin | 36518 | 1 | — | 0580-boot.js |
| skinFace | 36520 | 6 | — | 0580-boot.js |
| openSettingAt | 36527 | 8 | — | 0580-boot.js |
| openThemes | 36536 | 5 | — | 0580-boot.js |
| closeSkinTip | 36546 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36547 | 21 | skinTip | 0580-boot.js |
| tellBars | 36571 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36581 | 7 | — | 0580-boot.js |
| addKeyHint | 36589 | 4 | — | 0580-boot.js |
| syncKeyHints | 36593 | 6 | — | 0580-boot.js |
| fitKeyHints | 36601 | 13 | — | 0580-boot.js |
| applyTheme | 36615 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36646 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36670 | 20 | — | 0580-boot.js |
| chooseLanguage | 36693 | 5 | — | 0580-boot.js |
| langAutoLabel | 36699 | 5 | — | 0580-boot.js |
| langAutoNote | 36704 | 1 | — | 0580-boot.js |
| setLanguage | 36705 | 25 | — | 0580-boot.js |
| boot | 36754 | 29 | — | 0580-boot.js |
| startupMark | 36788 | 8 | — | 0580-boot.js |
| startEngine | 36796 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
