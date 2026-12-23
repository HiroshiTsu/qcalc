# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,781、ページの関数の一番上の関数 1,635、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22873 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30735 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29769 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24260 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5096 | 264 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22617 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25696 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27640 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13505 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31487 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSettings | 34292 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16427 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24912 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21703 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32537 | 193 | tools | 0480-tools-1.js |
| openWhole | 8861 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19021 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20696 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19787 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16650 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21495 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11221 | 157 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29369 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32288 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16170 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17213 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26036 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4575 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15923 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14203 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11387 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1731 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2721 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27874 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1598 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10591 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1738 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2226 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2462 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26206 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7990 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2686 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26334 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29642 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1735 | 48 | 2 | keepLine, releaseKept |
| histSel | 1713 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1740 | 7 | 2 | liveCell, liveCellOff |
| page | 2022 | 7 | 2 | setPage, settingsChanged |
| sugData | 12326 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1715 | 5 | 2 | memAdd, memOp |
| backupTip | 36408 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1713 | 4 | 2 | closeNews, showNews |
| fromBand | 1741 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5065 | 4 | 2 | commit, commitWork |
| ansLater | 556 | 3 | 2 | ansAgain, ansBack |
| committing | 5065 | 3 | 2 | commit, commitWork |
| skinTip | 36473 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1713 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1740 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1811 | 2 | 2 | autoFold, foldKeys |
| refitT | 775 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 856 | 1 | 2 | openSettings, saveSettings |
| livePending | 1739 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5065 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11764 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12326 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35118 | 1 | 2 | clearHistImport, importHistory |
| S | 824 | 81 | 1 | openSettings |
| NF | 895 | 44 | 1 | applyNumFmt |
| commaMode | 895 | 35 | 1 | applyNumFmt |
| engineReady | 3352 | 11 | 1 | startEngine |
| ansNos | 1615 | 9 | 1 | setAnsNos |
| PRO | 1164 | 6 | 1 | proChanged |
| keysFolded | 2270 | 6 | 1 | foldKeys |
| dualKeys | 2226 | 5 | 1 | applyDualKeys |
| histTouching | 1754 | 4 | 1 | histTouchEnd |
| rpnKeys | 2181 | 4 | 1 | buildKeypad |
| digitsSeen | 27078 | 4 | 1 | digitsMark |
| histReveal | 1744 | 3 | 1 | revealHistLine |
| pinch | 1871 | 3 | 1 | bindPinch |
| engineName | 34631 | 3 | 1 | startEngine |
| toastTimer | 346 | 2 | 1 | toast |
| ansFromPage | 566 | 2 | 1 | setAnsFromPage |
| liveRes | 1739 | 2 | 1 | showPreview |
| progEl | 2398 | 2 | 1 | progBand |
| previewTimer | 3352 | 2 | 1 | exprChanged |
| busyTimer | 5065 | 2 | 1 | commitWork |
| flashTimer | 5381 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 775 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 4 | — | 0020-helpers.js |
| copyText | 389 | 4 | — | 0020-helpers.js |
| openUrl | 393 | 4 | — | 0020-helpers.js |
| manualLang | 407 | 1 | — | 0020-helpers.js |
| manualUrl | 408 | 1 | — | 0020-helpers.js |
| manualPdf | 409 | 1 | — | 0020-helpers.js |
| loadManual | 410 | 11 | — | 0020-helpers.js |
| openManualWeb | 422 | 4 | — | 0020-helpers.js |
| openManual | 427 | 13 | — | 0020-helpers.js |
| renderManual | 440 | 32 | — | 0020-helpers.js |
| manualGo | 472 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 572 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 753 | 1 | — | 0040-settings.js |
| clampText | 754 | 1 | — | 0040-settings.js |
| textFactor | 755 | 1 | — | 0040-settings.js |
| textScale | 756 | 1 | — | 0040-settings.js |
| histScale | 757 | 1 | — | 0040-settings.js |
| wrapMode | 765 | 1 | — | 0040-settings.js |
| wrapChars | 766 | 1 | — | 0040-settings.js |
| applyWrap | 767 | 5 | — | 0040-settings.js |
| applyTextSize | 776 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 792 | 5 | refitT | 0040-settings.js |
| setTextFactor | 799 | 8 | — | 0040-settings.js |
| saveSettings | 857 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 877 | 4 | — | 0050-number-format.js |
| localeFormat | 884 | 11 | — | 0050-number-format.js |
| groupLike | 902 | 14 | — | 0050-number-format.js |
| applyNumFmt | 917 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 949 | 14 | — | 0050-number-format.js |
| isDigit | 963 | 1 | — | 0050-number-format.js |
| ungroupDots | 969 | 5 | — | 0050-number-format.js |
| unApart | 977 | 1 | — | 0050-number-format.js |
| toInternal | 978 | 12 | — | 0050-number-format.js |
| basedPoint | 991 | 1 | — | 0050-number-format.js |
| toDisplay | 994 | 1 | — | 0050-number-format.js |
| answerDisplay | 996 | 1 | — | 0050-number-format.js |
| withSigns | 997 | 7 | — | 0050-number-format.js |
| displayed | 1004 | 8 | — | 0050-number-format.js |
| mathSource | 1029 | 13 | — | 0050-number-format.js |
| commaMath | 1043 | 17 | — | 0050-number-format.js |
| decSign | 1061 | 1 | — | 0050-number-format.js |
| digitSpaces | 1073 | 23 | — | 0050-number-format.js |
| groupedRun | 1099 | 11 | — | 0050-number-format.js |
| barsProblem | 1113 | 5 | — | 0050-number-format.js |
| formatProblem | 1119 | 33 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1165 | 8 | — | 0060-pro.js |
| proOffered | 1173 | 1 | — | 0060-pro.js |
| hasPro | 1174 | 1 | — | 0060-pro.js |
| proGate | 1245 | 6 | — | 0060-pro.js |
| maxPrecision | 1251 | 1 | — | 0060-pro.js |
| try3dLeft | 1261 | 4 | — | 0060-pro.js |
| can3d | 1265 | 1 | — | 0060-pro.js |
| may3d | 1267 | 1 | — | 0060-pro.js |
| open3dOk | 1269 | 6 | — | 0060-pro.js |
| startTry3d | 1275 | 6 | — | 0060-pro.js |
| endTry3d | 1282 | 7 | — | 0060-pro.js |
| showTry3d | 1289 | 1 | — | 0060-pro.js |
| trycadLeft | 1294 | 1 | — | 0060-pro.js |
| trycadMark | 1298 | 1 | — | 0060-pro.js |
| trycadWasOn | 1299 | 1 | — | 0060-pro.js |
| cadOk | 1300 | 12 | — | 0060-pro.js |
| endTrycad | 1312 | 6 | — | 0060-pro.js |
| left3d | 1320 | 6 | — | 0060-pro.js |
| reviewApi | 1350 | 4 | — | 0060-pro.js |
| reviewRec | 1354 | 1 | — | 0060-pro.js |
| installTime | 1362 | 6 | — | 0060-pro.js |
| reviewWhy | 1369 | 22 | — | 0060-pro.js |
| reviewMoment | 1392 | 6 | — | 0060-pro.js |
| askReview | 1398 | 6 | — | 0060-pro.js |
| reviewNote | 1404 | 1 | — | 0060-pro.js |
| noteUse | 1410 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1415 | 9 | — | 0060-pro.js |
| reviewDone | 1425 | 7 | — | 0060-pro.js |
| decimalsOnly | 1439 | 1 | — | 0060-pro.js |
| optsFor | 1440 | 4 | — | 0060-pro.js |
| addNotes | 1447 | 4 | — | 0060-pro.js |
| exactBeside | 1454 | 4 | — | 0060-pro.js |
| plainerForms | 1458 | 17 | — | 0060-pro.js |
| engineOpts | 1475 | 7 | — | 0060-pro.js |
| timeLimit | 1505 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1523 | 14 | — | 0070-history.js |
| histLineCheck | 1563 | 16 | — | 0070-history.js |
| validAnsNo | 1579 | 1 | — | 0070-history.js |
| histNoOf | 1597 | 1 | — | 0070-history.js |
| numberLines | 1600 | 6 | histNo | 0070-history.js |
| ansSkip | 1614 | 1 | — | 0070-history.js |
| setAnsNos | 1623 | 4 | ansNos | 0070-history.js |
| ansOf | 1629 | 13 | — | 0070-history.js |
| ansFollowHistory | 1644 | 12 | — | 0070-history.js |
| ansNowIndex | 1657 | 6 | — | 0070-history.js |
| ansNowAt | 1664 | 6 | — | 0070-history.js |
| toAsk | 1685 | 1 | — | 0070-history.js |
| askUses | 1686 | 16 | — | 0070-history.js |
| saveHistoryNow | 1703 | 1 | — | 0070-history.js |
| trimHistory | 1706 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1765 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1771 | 1 | — | 0080-elements-1.js |
| histUser | 1772 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1773 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1799 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1814 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1825 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1847 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1853 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1872 | 1 | — | 0080-elements-1.js |
| pinchApply | 1875 | 9 | — | 0080-elements-1.js |
| freezeLong | 1888 | 9 | — | 0080-elements-1.js |
| thawLong | 1897 | 1 | — | 0080-elements-1.js |
| bindPinch | 1898 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2008 | 1 | — | 0080-elements-1.js |
| makeKey | 2047 | 44 | — | 0080-elements-1.js |
| bindPress | 2094 | 26 | — | 0080-elements-1.js |
| openVarPop | 2123 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2137 | 1 | — | 0080-elements-1.js |
| symPage | 2141 | 23 | — | 0080-elements-1.js |
| symFields | 2165 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2182 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2228 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2251 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2252 | 12 | — | 0080-elements-1.js |
| foldKeys | 2271 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2287 | 35 | — | 0080-elements-1.js |
| setPage | 2322 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2335 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2348 | 9 | — | 0080-elements-1.js |
| progOn | 2368 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2369 | 4 | — | 0080-elements-1.js |
| progType | 2374 | 7 | — | 0080-elements-1.js |
| progInt | 2382 | 5 | — | 0080-elements-1.js |
| progParts | 2387 | 11 | — | 0080-elements-1.js |
| progBand | 2399 | 10 | progEl | 0080-elements-1.js |
| progSave | 2409 | 1 | — | 0080-elements-1.js |
| rpnClean | 2425 | 10 | — | 0080-elements-1.js |
| rpnItem | 2436 | 8 | — | 0080-elements-1.js |
| rpnLine | 2445 | 1 | — | 0080-elements-1.js |
| rpnFill | 2447 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2454 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2461 | 1 | — | 0080-elements-1.js |
| rpnSave | 2463 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2464 | 1 | — | 0080-elements-1.js |
| rpnKey | 2468 | 7 | — | 0080-elements-1.js |
| rpnArg | 2478 | 14 | — | 0080-elements-1.js |
| rpnWork | 2495 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2505 | 1 | — | 0080-elements-1.js |
| rpnTake | 2506 | 15 | — | 0080-elements-1.js |
| rpnOp | 2521 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2546 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2557 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2568 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2574 | 7 | — | 0080-elements-1.js |
| rpnShown | 2585 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2598 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2629 | 6 | — | 0080-elements-1.js |
| progRefresh | 2636 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2641 | 37 | — | 0080-elements-1.js |
| offerUndo | 2687 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2692 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2710 | 8 | — | 0080-elements-1.js |
| tgt | 2722 | 1 | — | 0080-elements-1.js |
| targetChanged | 2723 | 1 | — | 0080-elements-1.js |
| boxSelected | 2725 | 1 | — | 0080-elements-1.js |
| insert | 2726 | 32 | — | 0080-elements-1.js |
| naturalKey | 2763 | 17 | — | 0080-elements-1.js |
| naturalMove | 2782 | 11 | — | 0080-elements-1.js |
| mlOn | 2800 | 1 | — | 0080-elements-1.js |
| mlSetup | 2811 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2840 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2842 | 1 | — | 0080-elements-1.js |
| mlFromField | 2845 | 12 | — | 0080-elements-1.js |
| mlChanged | 2858 | 12 | — | 0080-elements-1.js |
| mlWords | 2871 | 5 | — | 0080-elements-1.js |
| mlTeX | 2881 | 15 | — | 0080-elements-1.js |
| mlInsert | 2897 | 11 | — | 0080-elements-1.js |
| mlAction | 2909 | 9 | — | 0080-elements-1.js |
| action | 2918 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3008 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3126 | 14 | — | 0080-elements-1.js |
| autosize | 3140 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3162 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3169 | 15 | — | 0080-elements-1.js |
| revealX | 3184 | 15 | — | 0080-elements-1.js |
| focusExpr | 3199 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3217 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3257 | 1 | — | 0086-key-modes.js |
| kmParen | 3259 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3265 | 5 | — | 0086-key-modes.js |
| kmPlace | 3272 | 4 | — | 0086-key-modes.js |
| kmBuild | 3276 | 15 | — | 0086-key-modes.js |
| kmSet | 3291 | 4 | — | 0086-key-modes.js |
| kmSync | 3296 | 18 | — | 0086-key-modes.js |
| kmLeave | 3315 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3319 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3335 | 7 | — | 0090-elements-2.js |
| normalizeField | 3342 | 7 | — | 0090-elements-2.js |
| noteField | 3359 | 9 | — | 0090-elements-2.js |
| stepField | 3368 | 13 | — | 0090-elements-2.js |
| syncTyping | 3383 | 1 | — | 0090-elements-2.js |
| exprChanged | 3384 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3405 | 1 | — | 0090-elements-2.js |
| asRead | 3406 | 1 | — | 0090-elements-2.js |
| treeProblem | 3408 | 16 | — | 0090-elements-2.js |
| isOpen | 3425 | 1 | — | 0090-elements-2.js |
| updateMathView | 3429 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3459 | 8 | — | 0090-elements-2.js |
| mathMarks | 3470 | 9 | — | 0090-elements-2.js |
| naturalSource | 3482 | 8 | — | 0090-elements-2.js |
| revealAt | 3490 | 10 | — | 0090-elements-2.js |
| revealIn | 3501 | 5 | — | 0090-elements-2.js |
| inputNotes | 3538 | 74 | — | 0090-elements-2.js |
| withNotes | 3614 | 10 | — | 0090-elements-2.js |
| previewFor | 3626 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3651 | 9 | — | 0090-elements-2.js |
| previewRefs | 3663 | 9 | — | 0090-elements-2.js |
| runPreview | 3672 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3709 | 16 | — | 0090-elements-2.js |
| shownText | 3726 | 6 | — | 0090-elements-2.js |
| displayResult | 3732 | 6 | — | 0090-elements-2.js |
| copyResultText | 3740 | 5 | — | 0090-elements-2.js |
| latexOf | 3748 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3782 | 20 | — | 0090-elements-2.js |
| ungroupText | 3804 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3810 | 4 | — | 0090-elements-2.js |
| resultText | 3814 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3825 | 40 | — | 0090-elements-2.js |
| supText | 3878 | 1 | — | 0090-elements-2.js |
| topApprox | 3880 | 13 | — | 0090-elements-2.js |
| resultLines | 3894 | 7 | — | 0090-elements-2.js |
| hasUnits | 3902 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3908 | 7 | — | 0090-elements-2.js |
| numberNodes | 3918 | 41 | — | 0090-elements-2.js |
| plainInto | 3960 | 14 | — | 0090-elements-2.js |
| groupText | 3980 | 14 | — | 0090-elements-2.js |
| mathWords | 3998 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4062 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4093 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4130 | 7 | — | 0090-elements-2.js |
| showResult | 4137 | 20 | — | 0090-elements-2.js |
| showReply | 4157 | 1 | — | 0090-elements-2.js |
| fitLines | 4160 | 33 | — | 0090-elements-2.js |
| isMathWord | 4196 | 1 | — | 0090-elements-2.js |
| mathResult | 4199 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4339 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4340 | 6 | — | 0090-elements-2.js |
| localMessage | 4346 | 13 | — | 0090-elements-2.js |
| sayable | 4367 | 1 | — | 0090-elements-2.js |
| POLE | 4368 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4369 | 1 | — | 0090-elements-2.js |
| typedCall | 4371 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4375 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4386 | 1 | — | 0100-giac-1.js |
| casKind | 4390 | 4 | — | 0100-giac-1.js |
| lateReply | 4394 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4396 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4407 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4408 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4418 | 7 | — | 0100-giac-1.js |
| casHint | 4426 | 13 | — | 0100-giac-1.js |
| casLoad | 4442 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4446 | 9 | — | 0100-giac-1.js |
| casFailText | 4457 | 1 | — | 0100-giac-1.js |
| casPlain | 4464 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4465 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4470 | 6 | — | 0100-giac-1.js |
| casChecks | 4479 | 1 | — | 0100-giac-1.js |
| casSame | 4480 | 1 | — | 0100-giac-1.js |
| casClose | 4480 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4481 | 1 | — | 0100-giac-1.js |
| casCheck | 4481 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4488 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4518 | 21 | — | 0100-giac-1.js |
| casAngled | 4544 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4550 | 12 | — | 0100-giac-1.js |
| casSigned | 4565 | 9 | — | 0100-giac-1.js |
| casTry | 4575 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4721 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4744 | 64 | — | 0100-giac-1.js |
| whyNone | 4809 | 6 | — | 0100-giac-1.js |
| topArgs | 4816 | 10 | — | 0100-giac-1.js |
| orderNote | 4828 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4831 | 1 | — | 0100-giac-1.js |
| engineForm | 4832 | 1 | — | 0100-giac-1.js |
| exactAgain | 4843 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4854 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4892 | 15 | — | 0100-giac-1.js |
| quantityName | 4907 | 1 | — | 0100-giac-1.js |
| dimText | 4909 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4921 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4926 | 25 | — | 0100-giac-1.js |
| showPreview | 4959 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4971 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4972 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4973 | 36 | — | 0100-giac-1.js |
| inchHint | 5012 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5023 | 1 | — | 0100-giac-1.js |
| symbolNote | 5026 | 20 | — | 0100-giac-1.js |
| inchNote | 5046 | 11 | — | 0100-giac-1.js |
| cutMessage | 5058 | 6 | — | 0100-giac-1.js |
| commit | 5077 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5093 | 3 | — | 0100-giac-1.js |
| commitWork | 5096 | 264 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5375 | 1 | — | 0100-giac-1.js |
| keptStale | 5376 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5378 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5382 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5389 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5435 | 19 | — | 0100-giac-1.js |
| releaseKept | 5456 | 31 | kept | 0100-giac-1.js |
| keptCut | 5493 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5544 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5568 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5578 | 16 | — | 0100-giac-1.js |
| definitionMade | 5594 | 24 | — | 0100-giac-1.js |
| setInput | 5618 | 11 | — | 0100-giac-1.js |
| hasAns | 5635 | 1 | — | 0110-giac-2.js |
| ansResolved | 5636 | 14 | — | 0110-giac-2.js |
| ansAgain | 5655 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5679 | 7 | — | 0110-giac-2.js |
| announce | 5711 | 7 | — | 0110-giac-2.js |
| formBoxes | 5744 | 1 | — | 0110-giac-2.js |
| cfRow | 5746 | 1 | — | 0110-giac-2.js |
| cfCol | 5747 | 1 | — | 0110-giac-2.js |
| cfOp | 5748 | 1 | — | 0110-giac-2.js |
| cfBig | 5749 | 1 | — | 0110-giac-2.js |
| cfT | 5750 | 1 | — | 0110-giac-2.js |
| cfLbl | 5751 | 1 | — | 0110-giac-2.js |
| textWidth | 5851 | 1 | — | 0110-giac-2.js |
| cfTeX | 5853 | 1 | — | 0110-giac-2.js |
| renderTeX | 5854 | 4 | — | 0110-giac-2.js |
| scanBox | 5862 | 11 | — | 0110-giac-2.js |
| boxText | 5874 | 5 | — | 0110-giac-2.js |
| isName | 5879 | 1 | — | 0110-giac-2.js |
| asUnknown | 5882 | 5 | — | 0110-giac-2.js |
| formUnknown | 5890 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5892 | 9 | — | 0110-giac-2.js |
| formVar | 5902 | 5 | — | 0110-giac-2.js |
| formValue | 5907 | 10 | — | 0110-giac-2.js |
| eqNames | 5918 | 4 | — | 0110-giac-2.js |
| countEq | 5922 | 1 | — | 0110-giac-2.js |
| formProblems | 5924 | 36 | — | 0110-giac-2.js |
| formMissing | 5961 | 9 | — | 0110-giac-2.js |
| openForm | 5971 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6094 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6156 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6180 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6230 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6234 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6269 | 7 | — | 0110-giac-2.js |
| showCellPos | 6276 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6281 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6309 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6319 | 1 | — | 0110-giac-2.js |
| buildEquations | 6320 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6354 | 2 | — | 0110-giac-2.js |
| removeEquation | 6356 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6367 | 6 | — | 0110-giac-2.js |
| eqSide | 6374 | 5 | — | 0110-giac-2.js |
| solveExpr | 6379 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6393 | 4 | — | 0110-giac-2.js |
| closeForm | 6397 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6409 | 4 | — | 0110-giac-2.js |
| focusBox | 6416 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6425 | 11 | — | 0110-giac-2.js |
| formEnter | 6439 | 17 | — | 0110-giac-2.js |
| formChanged | 6456 | 68 | — | 0110-giac-2.js |
| revealResult | 6528 | 14 | — | 0110-giac-2.js |
| formInsert | 6543 | 17 | — | 0110-giac-2.js |
| formCalculate | 6560 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6593 | 8 | — | 0110-giac-2.js |
| formRestore | 6601 | 8 | — | 0110-giac-2.js |
| formRemember | 6610 | 19 | — | 0110-giac-2.js |
| keepDraft | 6632 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6637 | 5 | — | 0110-giac-2.js |
| formStep | 6643 | 14 | — | 0110-giac-2.js |
| formClear | 6657 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6668 | 23 | — | 0110-giac-2.js |
| matrixCells | 6692 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6702 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6715 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6732 | 11 | — | 0110-giac-2.js |
| pasteValue | 6745 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6753 | 10 | — | 0110-giac-2.js |
| pastedValues | 6764 | 12 | — | 0110-giac-2.js |
| pasteText | 6778 | 6 | — | 0110-giac-2.js |
| clipApi | 6787 | 1 | — | 0110-giac-2.js |
| clipShow | 6790 | 4 | — | 0110-giac-2.js |
| clipLook | 6794 | 8 | — | 0110-giac-2.js |
| clipPaste | 6802 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6815 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6882 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6891 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6920 | 27 | — | 0110-giac-2.js |
| parseBlock | 6947 | 17 | — | 0110-giac-2.js |
| formPaste | 6964 | 42 | — | 0110-giac-2.js |
| splitTop | 7008 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7019 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7062 | 9 | — | 0110-giac-2.js |
| hasX | 7077 | 1 | — | 0110-giac-2.js |
| r6 | 7078 | 1 | — | 0110-giac-2.js |
| eqVars | 7079 | 4 | — | 0110-giac-2.js |
| formGraphable | 7083 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7103 | 12 | — | 0110-giac-2.js |
| around | 7115 | 1 | — | 0110-giac-2.js |
| pairText | 7116 | 1 | — | 0110-giac-2.js |
| formGraph | 7117 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7201 | 11 | — | 0120-giac-3.js |
| plotSystem | 7213 | 15 | — | 0120-giac-3.js |
| matrixRows | 7239 | 15 | — | 0120-giac-3.js |
| graphRoute | 7254 | 39 | — | 0120-giac-3.js |
| graphOf | 7293 | 23 | — | 0120-giac-3.js |
| graphLabel | 7317 | 2 | — | 0120-giac-3.js |
| plottable | 7324 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7333 | 1 | — | 0120-giac-3.js |
| beforeClose | 7335 | 4 | — | 0120-giac-3.js |
| selectBox | 7341 | 17 | — | 0120-giac-3.js |
| firstPart | 7360 | 1 | — | 0120-giac-3.js |
| referenceParts | 7374 | 1 | — | 0120-giac-3.js |
| referenceText | 7375 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7376 | 1 | — | 0120-giac-3.js |
| lineRefs | 7378 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7379 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7406 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7408 | 20 | — | 0120-giac-3.js |
| putAns | 7431 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7442 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7444 | 1 | — | 0120-giac-3.js |
| rowValue | 7475 | 8 | — | 0120-giac-3.js |
| insertText | 7486 | 1 | — | 0120-giac-3.js |
| wrapValue | 7487 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7490 | 7 | — | 0120-giac-3.js |
| roundHowText | 7498 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7504 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7510 | 1 | — | 0120-giac-3.js |
| sureZeros | 7515 | 5 | — | 0120-giac-3.js |
| farFrom | 7521 | 8 | — | 0120-giac-3.js |
| halfUlp | 7530 | 1 | — | 0120-giac-3.js |
| keptValue | 7538 | 7 | — | 0120-giac-3.js |
| applyUnc | 7547 | 1 | — | 0120-giac-3.js |
| settlePM | 7552 | 1 | — | 0120-giac-3.js |
| settleUnc | 7557 | 22 | — | 0120-giac-3.js |
| pmRight | 7596 | 1 | — | 0120-giac-3.js |
| lossKind | 7597 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7612 | 1 | — | 0120-giac-3.js |
| lossFound | 7615 | 18 | — | 0120-giac-3.js |
| settleLoss | 7635 | 34 | — | 0120-giac-3.js |
| lossPreview | 7671 | 6 | — | 0120-giac-3.js |
| decParts | 7679 | 1 | — | 0120-giac-3.js |
| sigDigits | 7681 | 1 | — | 0120-giac-3.js |
| roundSig | 7683 | 1 | — | 0120-giac-3.js |
| decAgree | 7685 | 1 | — | 0120-giac-3.js |
| curPrecision | 7687 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7691 | 1 | — | 0120-giac-3.js |
| ansBack | 7707 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7725 | 1 | — | 0120-giac-3.js |
| bigGet | 7731 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7734 | 1 | — | 0120-giac-3.js |
| bigTried | 7735 | 1 | — | 0120-giac-3.js |
| hpGet | 7736 | 1 | — | 0120-giac-3.js |
| selUnc | 7740 | 5 | — | 0120-giac-3.js |
| lineUsable | 7746 | 1 | — | 0120-giac-3.js |
| refApprox | 7748 | 6 | — | 0120-giac-3.js |
| refineRefs | 7758 | 36 | — | 0120-giac-3.js |
| askExact | 7800 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7808 | 10 | — | 0120-giac-3.js |
| knowSure | 7820 | 26 | — | 0120-giac-3.js |
| sureRefs | 7847 | 1 | — | 0120-giac-3.js |
| lineAgain | 7853 | 1 | — | 0120-giac-3.js |
| ungrouped | 7854 | 1 | — | 0120-giac-3.js |
| bigExact | 7855 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7896 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7908 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7914 | 4 | — | 0120-giac-3.js |
| insertResult | 7919 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7957 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7966 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7968 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7974 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7975 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7983 | 1 | — | 0120-giac-3.js |
| renderHistory | 7991 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8030 | 4 | — | 0120-giac-3.js |
| drawOlder | 8034 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8049 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8053 | 12 | — | 0120-giac-3.js |
| historyItem | 8066 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8129 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8155 | 16 | — | 0120-giac-3.js |
| oneItems | 8177 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8178 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8179 | 11 | — | 0120-giac-3.js |
| oneLines | 8190 | 14 | — | 0120-giac-3.js |
| edgeFade | 8206 | 6 | — | 0120-giac-3.js |
| fadeSel | 8216 | 1 | — | 0120-giac-3.js |
| fadesIn | 8217 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8230 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8239 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8265 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8316 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8317 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8325 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8359 | 93 | — | 0120-giac-3.js |
| functionOfX | 8455 | 8 | — | 0120-giac-3.js |
| outerParens | 8464 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8483 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8542 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8552 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8562 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8575 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8579 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8591 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8593 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8606 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8609 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8629 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8635 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8636 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8643 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8673 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8674 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8678 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8696 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8814 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8861 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9047 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9109 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9141 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9162 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10276 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10290 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10293 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10299 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10300 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10321 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10322 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10334 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10344 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10406 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10446 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10575 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10617 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10624 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10625 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10637 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10638 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10639 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10640 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10646 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10672 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10680 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10746 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10788 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10797 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10806 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10815 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10825 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10839 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10855 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10860 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10872 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10873 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10875 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10878 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10884 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10897 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10898 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10900 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10907 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10925 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10936 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10941 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10955 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10970 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10984 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10985 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11034 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11036 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11079 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11097 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11105 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11126 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11127 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11139 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11155 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11189 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11203 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11210 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11211 | 7 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11221 | 157 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11379 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11388 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11406 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11415 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11436 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11442 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11463 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11469 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11479 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11494 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11526 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11531 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11570 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11599 | 17 | — | 0150-a-line-of-the.js |
| panel | 11618 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11663 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11736 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11744 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11765 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11770 | 14 | — | 0160-examples.js |
| runStarter | 11784 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11794 | 1 | — | 0160-examples.js |
| useExample | 11936 | 5 | — | 0160-examples.js |
| openExamples | 11941 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11975 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12015 | 7 | — | 0170-catalogs.js |
| catName | 12059 | 1 | — | 0170-catalogs.js |
| openCatalog | 12178 | 73 | — | 0170-catalogs.js |
| localName | 12256 | 6 | — | 0170-catalogs.js |
| catalogRow | 12262 | 35 | — | 0170-catalogs.js |
| functionTemplate | 12299 | 11 | — | 0170-catalogs.js |
| useItem | 12310 | 5 | — | 0170-catalogs.js |
| unitText | 12352 | 5 | — | 0170-catalogs.js |
| loadSugData | 12357 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12364 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12392 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12408 | 15 | — | 0170-catalogs.js |
| unitsIn | 12425 | 14 | — | 0170-catalogs.js |
| unitNote | 12439 | 1 | — | 0170-catalogs.js |
| conversionChips | 12474 | 13 | — | 0170-catalogs.js |
| nameChips | 12489 | 40 | — | 0170-catalogs.js |
| unitCategory | 12530 | 4 | — | 0170-catalogs.js |
| showSuggest | 12534 | 11 | — | 0170-catalogs.js |
| applySuggest | 12546 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12567 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12609 | 62 | — | 0170-catalogs.js |
| argContext | 12677 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12695 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12731 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12759 | 1 | — | 0180-plot.js |
| topParts | 12761 | 12 | — | 0180-plot.js |
| topEquals | 12774 | 9 | — | 0180-plot.js |
| polarText | 12784 | 1 | — | 0180-plot.js |
| lineItems | 12786 | 28 | — | 0180-plot.js |
| equal2dKey | 12818 | 1 | — | 0180-plot.js |
| equal2dFor | 12819 | 9 | — | 0180-plot.js |
| plotItems | 12828 | 7 | — | 0180-plot.js |
| itemDefines | 12838 | 1 | — | 0180-plot.js |
| boxKind | 12853 | 1 | — | 0180-plot.js |
| tRange | 12855 | 1 | — | 0180-plot.js |
| sampleCurve | 12857 | 27 | — | 0180-plot.js |
| marchCells | 12886 | 48 | — | 0180-plot.js |
| gridAxis | 12934 | 1 | — | 0180-plot.js |
| computeImplicit | 12936 | 50 | — | 0180-plot.js |
| implicitWindow | 12987 | 8 | — | 0180-plot.js |
| shownExpr | 12998 | 1 | — | 0180-plot.js |
| setItems | 12999 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13039 | 1 | — | 0190-sliders.js |
| sliderLetters | 13041 | 10 | — | 0190-sliders.js |
| withSliders | 13052 | 7 | — | 0190-sliders.js |
| sliderOf | 13062 | 9 | — | 0190-sliders.js |
| sliderSet | 13071 | 5 | — | 0190-sliders.js |
| sliderValues | 13076 | 5 | — | 0190-sliders.js |
| sliderShown | 13081 | 1 | — | 0190-sliders.js |
| sliderBox | 13084 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13212 | 22 | — | 0190-sliders.js |
| sliderGif | 13236 | 39 | — | 0190-sliders.js |
| frameWithBand | 13276 | 12 | — | 0190-sliders.js |
| closedCurve | 13290 | 6 | — | 0190-sliders.js |
| selfCrossings | 13302 | 35 | — | 0190-sliders.js |
| crossesItself | 13337 | 38 | — | 0190-sliders.js |
| overlapShare | 13378 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13414 | 1 | — | 0190-sliders.js |
| curveValue | 13415 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13431 | 23 | — | 0190-sliders.js |
| computeCurves | 13454 | 12 | — | 0190-sliders.js |
| curvesBox | 13467 | 8 | — | 0190-sliders.js |
| drawCurves | 13475 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13495 | 10 | — | 0190-sliders.js |
| openPlot | 13505 | 207 | — | 0190-sliders.js |
| openPlotWith | 13720 | 30 | — | 0190-sliders.js |
| askEngine | 13755 | 4 | — | 0190-sliders.js |
| askNumber | 13764 | 4 | — | 0190-sliders.js |
| askText | 13770 | 1 | — | 0190-sliders.js |
| withoutC | 13774 | 8 | — | 0190-sliders.js |
| applyPending | 13783 | 45 | — | 0190-sliders.js |
| compute | 13828 | 98 | — | 0190-sliders.js |
| autoView | 13926 | 50 | — | 0190-sliders.js |
| ctlRoom | 13977 | 4 | — | 0190-sliders.js |
| withoutRoom | 13982 | 5 | — | 0190-sliders.js |
| gifRoom | 13988 | 5 | — | 0190-sliders.js |
| niceStep | 13993 | 6 | — | 0190-sliders.js |
| fmt | 14000 | 7 | — | 0190-sliders.js |
| gridValues | 14009 | 8 | — | 0190-sliders.js |
| viewOk | 14018 | 4 | — | 0190-sliders.js |
| draw | 14022 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14133 | 27 | — | 0190-sliders.js |
| shortValue | 14162 | 10 | — | 0190-sliders.js |
| zoom | 14172 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14203 | 134 | — | 0190-sliders.js |
| showPoint | 14337 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14363 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14411 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14412 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14417 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14433 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14437 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14438 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14453 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14482 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14492 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14513 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14565 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14570 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14572 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14576 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14587 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14598 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14608 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14634 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14650 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14671 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14685 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14704 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14722 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14724 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14737 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14766 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14771 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14784 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14794 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14814 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14837 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14843 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14850 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14869 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14900 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14912 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14925 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14927 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14932 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14938 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14939 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14941 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14942 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14949 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14960 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14988 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15056 | 62 | — | 0230-area.js |
| syncAreaBox | 15119 | 8 | — | 0230-area.js |
| setAreaOpen | 15129 | 11 | — | 0230-area.js |
| revToggled | 15142 | 11 | — | 0230-area.js |
| revFailed | 15161 | 6 | — | 0230-area.js |
| revLit | 15167 | 1 | — | 0230-area.js |
| revTo3d | 15168 | 25 | — | 0230-area.js |
| revHint | 15195 | 13 | — | 0230-area.js |
| revReady | 15210 | 7 | — | 0230-area.js |
| buildShapes | 15221 | 27 | — | 0230-area.js |
| buildShapes2d | 15248 | 1 | — | 0230-area.js |
| drawShape2d | 15251 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15263 | 23 | — | 0230-area.js |
| areaG | 15286 | 1 | — | 0230-area.js |
| areaTyped | 15290 | 1 | — | 0230-area.js |
| areaPairChanged | 15291 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15363 | 16 | — | 0230-area.js |
| findCrossings | 15383 | 35 | — | 0230-area.js |
| crossingsOver | 15421 | 12 | — | 0230-area.js |
| niceNumber | 15435 | 14 | — | 0230-area.js |
| short | 15449 | 1 | — | 0230-area.js |
| splitRoots | 15451 | 8 | — | 0230-area.js |
| computeArea | 15462 | 11 | — | 0230-area.js |
| areaNotDrawn | 15474 | 10 | — | 0230-area.js |
| areaKey | 15485 | 4 | — | 0230-area.js |
| showAreaMode | 15489 | 7 | — | 0230-area.js |
| setAreaMode | 15496 | 11 | — | 0230-area.js |
| revealArea | 15508 | 9 | — | 0230-area.js |
| computeAreaOnly | 15518 | 75 | — | 0230-area.js |
| seriesY | 15595 | 11 | — | 0230-area.js |
| drawArea | 15606 | 88 | — | 0230-area.js |
| fmtK | 15695 | 5 | — | 0230-area.js |
| revState | 15701 | 4 | — | 0230-area.js |
| revUndoable | 15705 | 12 | — | 0230-area.js |
| revRestore | 15717 | 7 | — | 0230-area.js |
| revOpen | 15725 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15744 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15745 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15747 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15752 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15764 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15767 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15782 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15816 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15823 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15831 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15852 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15862 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15866 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15921 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15923 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16061 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16088 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16170 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16316 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16348 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16361 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16377 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16378 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16380 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16392 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16405 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16412 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16416 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16427 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16633 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16650 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16815 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16833 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16836 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16860 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16880 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16887 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16912 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16925 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16991 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17104 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17139 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17152 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17182 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17204 | 1 | — | 0260-volume.js |
| shapeTo3d | 17206 | 7 | — | 0260-volume.js |
| buildVolume3d | 17213 | 143 | — | 0260-volume.js |
| volumeAuto | 17358 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17370 | 6 | — | 0260-volume.js |
| drawSphere | 17378 | 26 | — | 0260-volume.js |
| clearVolume | 17405 | 8 | — | 0260-volume.js |
| setVolumeShade | 17415 | 15 | — | 0260-volume.js |
| solidNow | 17438 | 7 | — | 0260-volume.js |
| showSolidValues | 17445 | 17 | — | 0260-volume.js |
| solidRefresh | 17463 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17468 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17475 | 30 | — | 0260-volume.js |
| volumeSetup | 17506 | 10 | — | 0260-volume.js |
| realRegion | 17526 | 10 | — | 0260-volume.js |
| findRealRegion | 17536 | 58 | — | 0260-volume.js |
| signChanges | 17595 | 9 | — | 0260-volume.js |
| polar | 17604 | 1 | — | 0260-volume.js |
| regionExpr | 17607 | 6 | — | 0260-volume.js |
| regionNumeric | 17615 | 10 | — | 0260-volume.js |
| regionDigits | 17626 | 1 | — | 0260-volume.js |
| regionExact | 17632 | 1 | — | 0260-volume.js |
| regionIntegral | 17635 | 9 | — | 0260-volume.js |
| aboutValue | 17645 | 1 | — | 0260-volume.js |
| computeVolume | 17648 | 32 | — | 0260-volume.js |
| encOffer | 17683 | 9 | — | 0260-volume.js |
| computeSurface | 17694 | 64 | — | 0260-volume.js |
| encD | 17781 | 1 | — | 0260-volume.js |
| encGrid | 17783 | 5 | — | 0260-volume.js |
| encParts | 17789 | 22 | — | 0260-volume.js |
| encEdge | 17813 | 14 | — | 0260-volume.js |
| nearSimples | 17828 | 12 | — | 0260-volume.js |
| nearSimple | 17840 | 1 | — | 0260-volume.js |
| shiftSq | 17842 | 1 | — | 0260-volume.js |
| encValues | 17844 | 1 | — | 0260-volume.js |
| encRound | 17846 | 39 | — | 0260-volume.js |
| encRect | 17887 | 33 | — | 0260-volume.js |
| encSum | 17922 | 28 | — | 0260-volume.js |
| encNumeric | 17952 | 6 | — | 0260-volume.js |
| encText | 17959 | 12 | — | 0260-volume.js |
| encExpr | 17973 | 13 | — | 0260-volume.js |
| encIntegral | 17988 | 20 | — | 0260-volume.js |
| encRegion | 18011 | 34 | — | 0260-volume.js |
| computeEnclosed | 18046 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18136 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18137 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18150 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18162 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18183 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18185 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18285 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18358 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18375 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18375 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18377 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18384 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18399 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18407 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18413 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18447 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18457 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18469 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18553 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18559 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18568 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18640 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18642 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18651 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18676 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18707 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18773 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18793 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18806 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18817 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18818 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18824 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18874 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18875 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18881 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18905 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18914 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18945 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18952 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18955 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18962 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18980 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18984 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19008 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19015 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19020 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19021 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19205 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19218 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19268 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19276 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19292 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19326 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19344 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19345 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19352 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19358 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19370 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19375 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19390 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19409 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19430 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19480 | 10 | — | 0290-3d-plot-1.js |
| labText | 19491 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19494 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19495 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19506 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19521 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19526 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19545 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19560 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19589 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19591 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19593 | 1 | — | 0290-3d-plot-1.js |
| digits | 19595 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19605 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19609 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19616 | 29 | — | 0290-3d-plot-1.js |
| digText | 19646 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19655 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19657 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19659 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19663 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19675 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19755 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19764 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19780 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19787 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19960 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19987 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20016 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20037 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20049 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20062 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20075 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20133 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20136 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20165 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20243 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20274 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20315 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20360 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20367 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20373 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20382 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20387 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20393 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20394 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20395 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20399 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20400 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20401 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20409 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20461 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20485 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20542 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20572 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20603 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20627 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20634 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20689 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20696 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20907 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20926 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20969 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20972 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20973 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20975 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20979 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20985 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21100 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21149 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21169 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21304 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21317 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21374 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21495 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21660 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21703 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21903 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21924 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21926 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21937 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21956 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21987 | 1 | — | 0310-3d-plot-3.js |
| pp | 21989 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21992 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21999 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22009 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22016 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22054 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22094 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22102 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22109 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22139 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22141 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22148 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22165 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22179 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22254 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22369 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22439 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22468 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22521 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22546 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22605 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22617 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22869 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22873 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23656 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23669 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23690 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23721 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23941 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23942 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23944 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23953 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23954 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23956 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23959 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23960 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23966 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23977 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23978 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23991 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24024 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24038 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24058 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24081 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24105 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24126 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24141 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24161 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24187 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24197 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24221 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24234 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24260 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24797 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24803 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24805 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24824 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24882 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24886 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24892 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24900 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24912 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25116 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25119 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25122 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25123 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25124 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25150 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25157 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25169 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25178 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25198 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25221 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25227 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25231 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25250 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25288 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25332 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25366 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25368 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25369 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25375 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25377 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25389 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25402 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25414 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25425 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25444 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25457 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25479 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25486 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25498 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25503 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25548 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25576 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25591 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25628 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25696 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25916 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25941 | 14 | — | 0380-user-definitions.js |
| noteNames | 25956 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25972 | 27 | — | 0380-user-definitions.js |
| renameDef | 26003 | 9 | — | 0380-user-definitions.js |
| defsNow | 26013 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26019 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26035 | 1 | — | 0380-user-definitions.js |
| openDefs | 26036 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26180 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26188 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26207 | 9 | — | 0390-exchange-rates.js |
| openRates | 26216 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26250 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26260 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26261 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26270 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26281 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26291 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26335 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26356 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26368 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26381 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26394 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26395 | 28 | — | 0400-history-search-selection.js |
| selKey | 26428 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26429 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26453 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26478 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26486 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26515 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26523 | 12 | — | 0400-history-search-selection.js |
| selMore | 26535 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26608 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26613 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26625 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26626 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26642 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26651 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26676 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26701 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26715 | 7 | — | 0410-memory-keys.js |
| showMemory | 26722 | 9 | — | 0410-memory-keys.js |
| memOp | 26737 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26754 | 3 | — | 0410-memory-keys.js |
| memAdd | 26757 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26812 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26817 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26834 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26844 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26850 | 5 | — | 0420-what-is-new.js |
| closeNews | 26857 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26858 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26909 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26932 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26933 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26936 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26947 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26949 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26978 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26988 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26993 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27002 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27052 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27054 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27070 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27079 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27088 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27106 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27128 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27146 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27155 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27172 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27175 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27181 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27190 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27200 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27211 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27235 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27256 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27257 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27271 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27277 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27283 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27298 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27402 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27409 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27437 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27443 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27452 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27459 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27466 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27468 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27474 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27479 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27484 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27485 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27486 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27495 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27500 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27511 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27518 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27542 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27545 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27562 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27593 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27600 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27603 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27606 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27610 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27621 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27640 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27859 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27877 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27879 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27887 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27890 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27899 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27906 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27913 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27941 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27942 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27946 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27958 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27972 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28034 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28067 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28155 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28168 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28201 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28265 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28267 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28305 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28312 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28314 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28315 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28317 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28317 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28319 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28321 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28324 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28328 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28330 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28331 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28332 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28334 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28336 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28349 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28353 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28354 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28358 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28417 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28427 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28437 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28535 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28609 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28658 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28732 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28772 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28778 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28836 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28843 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28845 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28865 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28866 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28867 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28869 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28872 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28873 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28919 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28934 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28938 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28944 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28950 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28996 | 1 | — | 0450-conversion.js |
| fuelFrom | 28997 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29000 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29019 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29021 | 5 | — | 0460-statistics-1.js |
| statNum | 29027 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29042 | 5 | — | 0460-statistics-1.js |
| statVal | 29051 | 4 | — | 0460-statistics-1.js |
| statPlain | 29063 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29074 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29086 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29098 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29111 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29118 | 4 | — | 0460-statistics-1.js |
| statMedian | 29128 | 1 | — | 0460-statistics-1.js |
| statSum | 29132 | 5 | — | 0460-statistics-1.js |
| statOne | 29138 | 17 | — | 0460-statistics-1.js |
| allSame | 29158 | 1 | — | 0460-statistics-1.js |
| statLine | 29161 | 17 | — | 0460-statistics-1.js |
| statR2 | 29180 | 10 | — | 0460-statistics-1.js |
| statModels | 29191 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29310 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29320 | 19 | — | 0460-statistics-1.js |
| slipKey | 29367 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29369 | 155 | — | 0460-statistics-1.js |
| importDecode | 29539 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29556 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29577 | 7 | — | 0460-statistics-1.js |
| importParse | 29585 | 33 | — | 0460-statistics-1.js |
| importFailText | 29618 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29629 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29644 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29719 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29743 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29749 | 2 | — | 0460-statistics-1.js |
| noteWord | 29753 | 1 | — | 0460-statistics-1.js |
| noteUses | 29755 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29769 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30440 | 9 | — | 0460-statistics-1.js |
| DISTS | 30450 | 7 | — | 0460-statistics-1.js |
| distCheck | 30459 | 7 | — | 0460-statistics-1.js |
| distPdf | 30467 | 14 | — | 0460-statistics-1.js |
| distMoments | 30502 | 7 | — | 0470-statistics-2.js |
| distRange | 30509 | 8 | — | 0470-statistics-2.js |
| distExpr | 30523 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30540 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30583 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30611 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30627 | 8 | — | 0470-statistics-2.js |
| tickNum | 30635 | 1 | — | 0470-statistics-2.js |
| binStep | 30639 | 10 | — | 0470-statistics-2.js |
| statPoly | 30650 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30671 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30673 | 1 | — | 0470-statistics-2.js |
| statsNow | 30679 | 1 | — | 0470-statistics-2.js |
| statsWith | 30686 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30698 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30721 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30735 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31473 | 5 | — | 0470-statistics-2.js |
| convertPane | 31480 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31487 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31899 | 1 | — | 0480-tools-1.js |
| toolMatches | 31900 | 6 | — | 0480-tools-1.js |
| toolTexts | 31911 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31924 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31933 | 4 | — | 0480-tools-1.js |
| toolMoment | 31942 | 1 | — | 0480-tools-1.js |
| toolCopy | 31943 | 1 | — | 0480-tools-1.js |
| toolKeep | 31944 | 1 | — | 0480-tools-1.js |
| toolMemo | 31946 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31947 | 1 | — | 0480-tools-1.js |
| itApi | 31948 | 8 | — | 0480-tools-1.js |
| loadCAD | 31957 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31963 | 4 | — | 0480-tools-1.js |
| cadApi | 31967 | 12 | — | 0480-tools-1.js |
| openCAD | 31979 | 4 | — | 0480-tools-1.js |
| pickCad | 31985 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32010 | 8 | — | 0480-tools-1.js |
| cadArrived | 32018 | 26 | — | 0480-tools-1.js |
| loadAR | 32045 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32048 | 4 | — | 0480-tools-1.js |
| arApi | 32054 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32061 | 3 | — | 0480-tools-1.js |
| loadTech | 32067 | 4 | — | 0480-tools-1.js |
| jsonOf | 32071 | 1 | — | 0480-tools-1.js |
| techApi | 32072 | 23 | — | 0480-tools-1.js |
| openTech | 32095 | 3 | — | 0480-tools-1.js |
| addToolLine | 32100 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32114 | 1 | — | 0480-tools-1.js |
| itKindOf | 32119 | 15 | — | 0480-tools-1.js |
| itWork | 32134 | 4 | — | 0480-tools-1.js |
| itPreview | 32139 | 8 | — | 0480-tools-1.js |
| itCommit | 32148 | 8 | — | 0480-tools-1.js |
| updateItBand | 32159 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32175 | 3 | — | 0480-tools-1.js |
| useTool | 32178 | 11 | — | 0480-tools-1.js |
| toolRow | 32189 | 5 | — | 0480-tools-1.js |
| openTools | 32194 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32260 | 2 | — | 0480-tools-1.js |
| PV | 32263 | 23 | — | 0480-tools-1.js |
| PHYS | 32288 | 144 | — | 0480-tools-1.js |
| sigDigits | 32433 | 8 | — | 0480-tools-1.js |
| sigRound | 32443 | 13 | — | 0480-tools-1.js |
| unitShow | 32457 | 1 | — | 0480-tools-1.js |
| supNum | 32458 | 1 | — | 0480-tools-1.js |
| unitDim | 32461 | 8 | — | 0480-tools-1.js |
| closedExpr | 32472 | 1 | — | 0480-tools-1.js |
| physValue | 32473 | 15 | — | 0480-tools-1.js |
| physParse | 32489 | 6 | — | 0480-tools-1.js |
| physSolve | 32496 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32537 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32738 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32739 | 1 | — | 0480-tools-1.js |
| prRng | 32742 | 5 | — | 0480-tools-1.js |
| prGcd | 32747 | 1 | — | 0480-tools-1.js |
| prQ | 32748 | 1 | — | 0480-tools-1.js |
| prQtext | 32749 | 1 | — | 0480-tools-1.js |
| prPoly | 32752 | 9 | — | 0480-tools-1.js |
| prMake | 32762 | 75 | — | 0480-tools-1.js |
| prSteps | 32838 | 1 | — | 0480-tools-1.js |
| prAsk | 32839 | 6 | — | 0480-tools-1.js |
| prAnswer | 32846 | 8 | — | 0480-tools-1.js |
| prParts | 32855 | 7 | — | 0480-tools-1.js |
| prJudge | 32863 | 23 | — | 0480-tools-1.js |
| prHint | 32887 | 11 | — | 0480-tools-1.js |
| prRedo | 32898 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32899 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32900 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32904 | 2 | — | 0480-tools-1.js |
| prIsIT | 32906 | 1 | — | 0480-tools-1.js |
| prSub | 32907 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32908 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32909 | 76 | — | 0480-tools-1.js |
| prAskIT | 32985 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33011 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33023 | 18 | — | 0480-tools-1.js |
| prHintIT | 33042 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33070 | 32 | — | 0480-tools-1.js |
| itGoName | 33218 | 6 | — | 0490-tools-2.js |
| itGo | 33224 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33229 | 23 | — | 0490-tools-2.js |
| openITIndex | 33252 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33266 | 13 | — | 0490-tools-2.js |
| prPrint | 33279 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33289 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33399 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33483 | 1 | — | 0490-tools-2.js |
| cardOf | 33492 | 1 | — | 0490-tools-2.js |
| levelName | 33493 | 1 | — | 0490-tools-2.js |
| openLearn | 33494 | 30 | — | 0490-tools-2.js |
| cardGraph | 33525 | 34 | — | 0490-tools-2.js |
| cardExample | 33563 | 18 | — | 0490-tools-2.js |
| cardSection | 33581 | 1 | — | 0490-tools-2.js |
| symLearned | 33598 | 1 | — | 0490-tools-2.js |
| symDictInto | 33599 | 26 | — | 0490-tools-2.js |
| symExample | 33629 | 7 | — | 0490-tools-2.js |
| symSlider | 33637 | 25 | — | 0490-tools-2.js |
| openSymCard | 33663 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33690 | 33 | — | 0490-tools-2.js |
| openCard | 33724 | 34 | — | 0490-tools-2.js |
| autoArgs | 33759 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33769 | 27 | — | 0490-tools-2.js |
| keyWhere | 33800 | 8 | — | 0490-tools-2.js |
| howShown | 33808 | 1 | — | 0490-tools-2.js |
| howGo | 33809 | 1 | — | 0490-tools-2.js |
| howRow | 33810 | 9 | — | 0490-tools-2.js |
| cardForLine | 33820 | 24 | — | 0490-tools-2.js |
| cardKeys | 33845 | 1 | — | 0490-tools-2.js |
| cardHow | 33850 | 7 | — | 0490-tools-2.js |
| lsE | 33858 | 1 | — | 0490-tools-2.js |
| lsS | 33859 | 1 | — | 0490-tools-2.js |
| ownText | 33861 | 1 | — | 0490-tools-2.js |
| lessonFill | 33872 | 10 | — | 0490-tools-2.js |
| prHow | 33884 | 1 | — | 0490-tools-2.js |
| unitSheet | 33887 | 10 | — | 0490-tools-2.js |
| newestLine | 33900 | 1 | — | 0490-tools-2.js |
| openToolId | 33901 | 1 | — | 0490-tools-2.js |
| open3dTry | 33902 | 7 | — | 0490-tools-2.js |
| needLine | 33909 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33910 | 36 | — | 0490-tools-2.js |
| openAppCard | 33946 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33965 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33970 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33978 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33990 | 8 | — | 0500-lists.js |
| openLists | 33998 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34008 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34075 | 2 | — | 0510-result-actions.js |
| copyActs | 34077 | 1 | — | 0510-result-actions.js |
| valueSheet | 34078 | 6 | — | 0510-result-actions.js |
| resultSheet | 34092 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34105 | 7 | — | 0510-result-actions.js |
| keepResult | 34119 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34292 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34497 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34537 | 1 | — | 0520-settings.js |
| updateChips | 34538 | 12 | — | 0520-settings.js |
| fitBar | 34556 | 8 | — | 0520-settings.js |
| fitEntry | 34574 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34590 | 10 | — | 0520-settings.js |
| precisionSheet | 34601 | 14 | — | 0520-settings.js |
| cycle | 34615 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34641 | 5 | — | 0530-about.js |
| shareApp | 34647 | 6 | — | 0530-about.js |
| sendFeedback | 34655 | 9 | — | 0530-about.js |
| openAbout | 34664 | 51 | — | 0530-about.js |
| loadLicenses | 34716 | 10 | — | 0530-about.js |
| openLicenses | 34726 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34756 | 1 | — | 0540-pro.js |
| proPrompt | 34762 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34799 | 5 | — | 0540-pro.js |
| openTerms | 34807 | 1 | — | 0540-pro.js |
| cautionLine | 34813 | 4 | — | 0540-pro.js |
| joinSentences | 34818 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34823 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34835 | 1 | — | 0540-pro.js |
| PRO_LINE | 34837 | 24 | — | 0540-pro.js |
| PRO_INFO | 34862 | 32 | — | 0540-pro.js |
| proFeatures | 34898 | 7 | — | 0540-pro.js |
| proIco | 34928 | 6 | — | 0540-pro.js |
| freeFeatures | 34935 | 6 | — | 0540-pro.js |
| openPro | 34941 | 7 | — | 0540-pro.js |
| proStrip | 34952 | 18 | — | 0540-pro.js |
| fillPro | 34970 | 78 | — | 0540-pro.js |
| buyPro | 35048 | 4 | — | 0540-pro.js |
| restorePro | 35052 | 5 | — | 0540-pro.js |
| proChanged | 35058 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35074 | 30 | — | 0550-export.js |
| plainNumber | 35109 | 4 | — | 0550-export.js |
| clearHistImport | 35121 | 4 | histImport | 0550-export.js |
| importHistory | 35125 | 6 | histImport | 0550-export.js |
| csvContext | 35146 | 6 | — | 0550-export.js |
| readContext | 35152 | 13 | — | 0550-export.js |
| mapSnapshot | 35165 | 1 | — | 0550-export.js |
| fitFormOk | 35170 | 1 | — | 0550-export.js |
| histArith | 35171 | 1 | — | 0550-export.js |
| histValueOk | 35172 | 1 | — | 0550-export.js |
| saysExact | 35175 | 1 | — | 0550-export.js |
| keptValueOk | 35176 | 1 | — | 0550-export.js |
| histDec | 35184 | 1 | — | 0550-export.js |
| histKindCell | 35192 | 1 | — | 0550-export.js |
| histValueCell | 35199 | 1 | — | 0550-export.js |
| histSolFits | 35202 | 9 | — | 0550-export.js |
| histValueFits | 35214 | 21 | — | 0550-export.js |
| histToolFromFile | 35239 | 15 | — | 0550-export.js |
| exprForm | 35258 | 1 | — | 0550-export.js |
| histKeyExpr | 35259 | 1 | — | 0550-export.js |
| histFromComma | 35261 | 7 | — | 0550-export.js |
| histFromFile | 35272 | 6 | — | 0550-export.js |
| histExprFromFile | 35281 | 4 | — | 0550-export.js |
| histMinute | 35287 | 1 | — | 0550-export.js |
| histFileSame | 35300 | 23 | — | 0550-export.js |
| histAnswerKey | 35326 | 6 | — | 0550-export.js |
| histSameLine | 35335 | 2 | — | 0550-export.js |
| renumberRead | 35341 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35356 | 6 | — | 0550-export.js |
| parseHistoryFile | 35363 | 91 | — | 0550-export.js |
| histCsvKey | 35479 | 1 | — | 0550-export.js |
| readHistoryFile | 35488 | 85 | histPinned | 0550-export.js |
| historyFileText | 35577 | 1 | — | 0550-export.js |
| exportHistory | 35580 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35611 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35616 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35624 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35634 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35640 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35649 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35667 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35697 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35720 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35727 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35762 | 7 | — | 0570-back-pause.js |
| resetKeys | 35773 | 5 | — | 0570-back-pause.js |
| resetSheet | 35778 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35803 | 12 | — | 0570-back-pause.js |
| undoReady | 35817 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35821 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35823 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35826 | 7 | — | 0570-back-pause.js |
| resetAll | 35833 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35863 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35872 | 23 | — | 0570-back-pause.js |
| defsOf | 35895 | 1 | — | 0570-back-pause.js |
| namesGone | 35897 | 10 | — | 0570-back-pause.js |
| putBackLater | 35910 | 7 | — | 0570-back-pause.js |
| lostSheet | 35919 | 10 | — | 0570-back-pause.js |
| resetUndo | 35929 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35990 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35999 | 4 | — | 0570-back-pause.js |
| plainObj | 36003 | 1 | — | 0570-back-pause.js |
| keptInner | 36005 | 1 | — | 0570-back-pause.js |
| nameOk | 36007 | 1 | — | 0570-back-pause.js |
| textOk | 36008 | 1 | — | 0570-back-pause.js |
| defVarOk | 36009 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36010 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36013 | 2 | — | 0570-back-pause.js |
| backupValue | 36016 | 57 | — | 0570-back-pause.js |
| backupCheck | 36076 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36125 | 4 | — | 0570-back-pause.js |
| utf8Size | 36150 | 10 | — | 0570-back-pause.js |
| megabytes | 36160 | 1 | — | 0570-back-pause.js |
| groupedInt | 36161 | 1 | — | 0570-back-pause.js |
| backupOver | 36163 | 35 | — | 0570-back-pause.js |
| backupData | 36199 | 24 | — | 0570-back-pause.js |
| backupExport | 36223 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36260 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36274 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36292 | 13 | — | 0570-back-pause.js |
| backupArrived | 36306 | 7 | — | 0570-back-pause.js |
| backupSheet | 36314 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36344 | 1 | — | 0570-back-pause.js |
| defineEach | 36346 | 12 | — | 0570-back-pause.js |
| backupApply | 36358 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36409 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36410 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36443 | 3 | — | 0580-boot.js |
| activeSkin | 36446 | 1 | — | 0580-boot.js |
| skinFace | 36448 | 6 | — | 0580-boot.js |
| openSettingAt | 36455 | 8 | — | 0580-boot.js |
| openThemes | 36464 | 5 | — | 0580-boot.js |
| closeSkinTip | 36474 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36475 | 21 | skinTip | 0580-boot.js |
| tellBars | 36499 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36509 | 7 | — | 0580-boot.js |
| addKeyHint | 36517 | 4 | — | 0580-boot.js |
| syncKeyHints | 36521 | 6 | — | 0580-boot.js |
| fitKeyHints | 36529 | 13 | — | 0580-boot.js |
| applyTheme | 36543 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36574 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36598 | 20 | — | 0580-boot.js |
| chooseLanguage | 36621 | 5 | — | 0580-boot.js |
| langAutoLabel | 36627 | 5 | — | 0580-boot.js |
| langAutoNote | 36632 | 1 | — | 0580-boot.js |
| setLanguage | 36633 | 25 | — | 0580-boot.js |
| boot | 36682 | 29 | — | 0580-boot.js |
| startupMark | 36716 | 8 | — | 0580-boot.js |
| startEngine | 36724 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
