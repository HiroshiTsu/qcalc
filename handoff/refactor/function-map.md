# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,808、ページの関数の一番上の関数 1,773、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24451 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32526 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31537 | 689 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25867 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5634 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24195 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33418 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27315 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29343 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14534 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36246 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17897 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26525 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23280 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9554 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20586 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34546 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22273 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21358 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18120 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23072 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11975 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31135 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27687 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18684 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34248 | 146 | tools | 0480-tools-1.js |
| revShells | 17376 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17640 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4975 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15238 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12144 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1843 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2838 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29580 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1665 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11296 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1850 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2343 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27868 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8670 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2805 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27981 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31409 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1847 | 57 | 2 | keepLine, releaseKept |
| histSel | 1825 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1852 | 8 | 2 | liveCell, liveCellOff |
| page | 2134 | 7 | 2 | setPage, settingsChanged |
| sugData | 13286 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1827 | 5 | 2 | memAdd, memOp |
| backupTip | 38435 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1825 | 4 | 2 | closeNews, showNews |
| fromBand | 1853 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5563 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5563 | 3 | 2 | commit, commitWork |
| skinTip | 38500 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1825 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1852 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1923 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1851 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5563 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12633 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13286 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37138 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 45 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3551 | 11 | 1 | startEngine |
| ansNos | 1683 | 10 | 1 | setAnsNos |
| PRO | 1228 | 6 | 1 | proChanged |
| keysFolded | 2387 | 6 | 1 | foldKeys |
| rpnKeys | 2298 | 5 | 1 | buildKeypad |
| dualKeys | 2343 | 5 | 1 | applyDualKeys |
| histTouching | 1866 | 4 | 1 | histTouchEnd |
| digitsSeen | 28768 | 4 | 1 | digitsMark |
| histReveal | 1856 | 3 | 1 | revealHistLine |
| pinch | 1983 | 3 | 1 | bindPinch |
| engineName | 36652 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1851 | 2 | 1 | showPreview |
| progEl | 2515 | 2 | 1 | progBand |
| rpnEl | 2715 | 2 | 1 | rpnPaint |
| previewTimer | 3551 | 2 | 1 | exprChanged |
| busyTimer | 5563 | 2 | 1 | commitWork |
| flashTimer | 5928 | 2 | 1 | flashRecorded |
| iRad | 15644 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1229 | 8 | — | 0060-pro.js |
| proOffered | 1237 | 1 | — | 0060-pro.js |
| hasPro | 1238 | 1 | — | 0060-pro.js |
| proGate | 1309 | 6 | — | 0060-pro.js |
| maxPrecision | 1315 | 1 | — | 0060-pro.js |
| try3dLeft | 1325 | 4 | — | 0060-pro.js |
| can3d | 1329 | 1 | — | 0060-pro.js |
| may3d | 1331 | 1 | — | 0060-pro.js |
| open3dOk | 1333 | 6 | — | 0060-pro.js |
| startTry3d | 1339 | 6 | — | 0060-pro.js |
| endTry3d | 1346 | 7 | — | 0060-pro.js |
| showTry3d | 1353 | 1 | — | 0060-pro.js |
| trycadLeft | 1358 | 1 | — | 0060-pro.js |
| trycadMark | 1362 | 1 | — | 0060-pro.js |
| trycadWasOn | 1363 | 1 | — | 0060-pro.js |
| cadOk | 1364 | 12 | — | 0060-pro.js |
| endTrycad | 1376 | 6 | — | 0060-pro.js |
| left3d | 1384 | 6 | — | 0060-pro.js |
| reviewApi | 1414 | 4 | — | 0060-pro.js |
| reviewRec | 1418 | 1 | — | 0060-pro.js |
| installTime | 1426 | 6 | — | 0060-pro.js |
| reviewWhy | 1433 | 22 | — | 0060-pro.js |
| reviewMoment | 1456 | 6 | — | 0060-pro.js |
| askReview | 1462 | 6 | — | 0060-pro.js |
| reviewNote | 1468 | 1 | — | 0060-pro.js |
| noteUse | 1474 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1479 | 9 | — | 0060-pro.js |
| reviewDone | 1489 | 7 | — | 0060-pro.js |
| decimalsOnly | 1503 | 1 | — | 0060-pro.js |
| optsFor | 1504 | 4 | — | 0060-pro.js |
| addNotes | 1511 | 4 | — | 0060-pro.js |
| exactBeside | 1518 | 4 | — | 0060-pro.js |
| plainerForms | 1522 | 18 | — | 0060-pro.js |
| engineOpts | 1540 | 7 | — | 0060-pro.js |
| timeLimit | 1570 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1588 | 14 | — | 0070-history.js |
| histLineCheck | 1630 | 16 | — | 0070-history.js |
| validAnsNo | 1646 | 1 | — | 0070-history.js |
| histNoOf | 1664 | 1 | — | 0070-history.js |
| numberLines | 1667 | 6 | histNo | 0070-history.js |
| ansSkip | 1682 | 1 | — | 0070-history.js |
| setAnsNos | 1691 | 4 | ansNos | 0070-history.js |
| ansOf | 1697 | 13 | — | 0070-history.js |
| ansFollowHistory | 1712 | 9 | — | 0070-history.js |
| ansOfNow | 1722 | 7 | — | 0070-history.js |
| keepAsAns | 1731 | 15 | — | 0070-history.js |
| ansAgain | 1746 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1769 | 6 | — | 0070-history.js |
| ansNowAt | 1776 | 6 | — | 0070-history.js |
| toAsk | 1797 | 1 | — | 0070-history.js |
| askUses | 1798 | 16 | — | 0070-history.js |
| saveHistoryNow | 1815 | 1 | — | 0070-history.js |
| trimHistory | 1818 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1877 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1883 | 1 | — | 0080-elements-1.js |
| histUser | 1884 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1885 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1911 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1926 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1937 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1959 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1965 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1984 | 1 | — | 0080-elements-1.js |
| pinchApply | 1987 | 9 | — | 0080-elements-1.js |
| freezeLong | 2000 | 9 | — | 0080-elements-1.js |
| thawLong | 2009 | 1 | — | 0080-elements-1.js |
| bindPinch | 2010 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2120 | 1 | — | 0080-elements-1.js |
| makeKey | 2159 | 46 | — | 0080-elements-1.js |
| bindPress | 2208 | 25 | — | 0080-elements-1.js |
| openVarPop | 2236 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2248 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2254 | 1 | — | 0080-elements-1.js |
| symPage | 2258 | 23 | — | 0080-elements-1.js |
| symFields | 2282 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2299 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2345 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2368 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2369 | 12 | — | 0080-elements-1.js |
| foldKeys | 2388 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2404 | 35 | — | 0080-elements-1.js |
| setPage | 2439 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2452 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2465 | 9 | — | 0080-elements-1.js |
| progOn | 2485 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2486 | 4 | — | 0080-elements-1.js |
| progType | 2491 | 7 | — | 0080-elements-1.js |
| progInt | 2499 | 5 | — | 0080-elements-1.js |
| progParts | 2504 | 11 | — | 0080-elements-1.js |
| progBand | 2516 | 10 | progEl | 0080-elements-1.js |
| progSave | 2526 | 1 | — | 0080-elements-1.js |
| rpnClean | 2542 | 10 | — | 0080-elements-1.js |
| rpnItem | 2553 | 8 | — | 0080-elements-1.js |
| rpnLine | 2562 | 1 | — | 0080-elements-1.js |
| rpnFill | 2564 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2571 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2578 | 1 | — | 0080-elements-1.js |
| rpnSave | 2580 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2581 | 1 | — | 0080-elements-1.js |
| rpnKey | 2585 | 7 | — | 0080-elements-1.js |
| rpnArg | 2595 | 14 | — | 0080-elements-1.js |
| rpnWork | 2612 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2622 | 1 | — | 0080-elements-1.js |
| rpnTake | 2623 | 16 | — | 0080-elements-1.js |
| rpnOp | 2639 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2664 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2675 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2686 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2692 | 7 | — | 0080-elements-1.js |
| rpnShown | 2703 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2716 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2745 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2748 | 6 | — | 0080-elements-1.js |
| progRefresh | 2755 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2760 | 37 | — | 0080-elements-1.js |
| offerUndo | 2806 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2811 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2829 | 6 | — | 0080-elements-1.js |
| nfOpts | 2839 | 1 | — | 0080-elements-1.js |
| tgt | 2843 | 1 | — | 0080-elements-1.js |
| boxed | 2843 | 1 | — | 0080-elements-1.js |
| targetChanged | 2846 | 1 | — | 0080-elements-1.js |
| boxSelected | 2848 | 1 | — | 0080-elements-1.js |
| insert | 2851 | 34 | — | 0080-elements-1.js |
| naturalKey | 2890 | 17 | — | 0080-elements-1.js |
| naturalMove | 2909 | 11 | — | 0080-elements-1.js |
| mlOn | 2928 | 1 | — | 0080-elements-1.js |
| mlSetup | 2939 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2970 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2972 | 1 | — | 0080-elements-1.js |
| mlFromField | 2976 | 22 | — | 0080-elements-1.js |
| mlPlain | 2998 | 5 | — | 0080-elements-1.js |
| mlChanged | 3005 | 9 | — | 0080-elements-1.js |
| mlText | 3014 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3015 | 2 | — | 0080-elements-1.js |
| mlWords | 3018 | 5 | — | 0080-elements-1.js |
| mlInsert | 3024 | 14 | — | 0080-elements-1.js |
| mlAction | 3039 | 8 | — | 0080-elements-1.js |
| action | 3047 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3137 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3256 | 14 | — | 0080-elements-1.js |
| autosize | 3270 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3292 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3299 | 15 | — | 0080-elements-1.js |
| revealX | 3314 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3337 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3372 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3373 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3409 | 1 | — | 0086-key-modes.js |
| kmParen | 3411 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3417 | 5 | — | 0086-key-modes.js |
| kmBuild | 3422 | 12 | — | 0086-key-modes.js |
| kmTitle | 3434 | 1 | — | 0086-key-modes.js |
| kmChoose | 3435 | 5 | — | 0086-key-modes.js |
| kmSet | 3440 | 4 | — | 0086-key-modes.js |
| kmSync | 3445 | 22 | — | 0086-key-modes.js |
| kmLeave | 3468 | 1 | — | 0086-key-modes.js |
| focusExpr | 3469 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3483 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3502 | 9 | — | 0090-elements-2.js |
| givenExpr | 3518 | 23 | — | 0090-elements-2.js |
| normalizeField | 3541 | 7 | — | 0090-elements-2.js |
| noteField | 3558 | 9 | — | 0090-elements-2.js |
| stepField | 3567 | 13 | — | 0090-elements-2.js |
| syncTyping | 3582 | 1 | — | 0090-elements-2.js |
| exprChanged | 3583 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3604 | 1 | — | 0090-elements-2.js |
| asRead | 3605 | 1 | — | 0090-elements-2.js |
| treeProblem | 3607 | 23 | — | 0090-elements-2.js |
| isOpen | 3631 | 1 | — | 0090-elements-2.js |
| updateMathView | 3635 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3668 | 9 | — | 0090-elements-2.js |
| mathMarks | 3680 | 9 | — | 0090-elements-2.js |
| naturalSource | 3693 | 8 | — | 0090-elements-2.js |
| revealAt | 3701 | 10 | — | 0090-elements-2.js |
| revealIn | 3712 | 5 | — | 0090-elements-2.js |
| inputNotes | 3762 | 70 | — | 0090-elements-2.js |
| withNotes | 3834 | 10 | — | 0090-elements-2.js |
| previewFor | 3846 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3871 | 9 | — | 0090-elements-2.js |
| previewRefs | 3883 | 9 | — | 0090-elements-2.js |
| runPreview | 3892 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3929 | 16 | — | 0090-elements-2.js |
| resultOf | 3947 | 1 | — | 0090-elements-2.js |
| shownText | 3948 | 6 | — | 0090-elements-2.js |
| displayResult | 3954 | 6 | — | 0090-elements-2.js |
| copyResultText | 3962 | 5 | — | 0090-elements-2.js |
| latexOf | 3970 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4004 | 20 | — | 0090-elements-2.js |
| ungroupText | 4026 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4032 | 4 | — | 0090-elements-2.js |
| resultText | 4036 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4047 | 40 | — | 0090-elements-2.js |
| supText | 4100 | 1 | — | 0090-elements-2.js |
| topApprox | 4102 | 13 | — | 0090-elements-2.js |
| resultLines | 4116 | 7 | — | 0090-elements-2.js |
| hasUnits | 4124 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4130 | 7 | — | 0090-elements-2.js |
| numberNodes | 4140 | 41 | — | 0090-elements-2.js |
| plainInto | 4182 | 14 | — | 0090-elements-2.js |
| groupText | 4202 | 14 | — | 0090-elements-2.js |
| mathWords | 4220 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4284 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4315 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4352 | 7 | — | 0090-elements-2.js |
| showResult | 4359 | 20 | — | 0090-elements-2.js |
| showReply | 4379 | 1 | — | 0090-elements-2.js |
| fitLines | 4382 | 33 | — | 0090-elements-2.js |
| isMathWord | 4418 | 1 | — | 0090-elements-2.js |
| mathResult | 4421 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4632 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4633 | 6 | — | 0090-elements-2.js |
| argName | 4719 | 8 | — | 0090-elements-2.js |
| argNames | 4727 | 1 | — | 0090-elements-2.js |
| kindText | 4728 | 7 | — | 0090-elements-2.js |
| localMessage | 4737 | 16 | — | 0090-elements-2.js |
| sayable | 4761 | 1 | — | 0090-elements-2.js |
| POLE | 4762 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4763 | 1 | — | 0090-elements-2.js |
| typedCall | 4765 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4769 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4780 | 1 | — | 0100-giac-1.js |
| casKind | 4784 | 4 | — | 0100-giac-1.js |
| lateReply | 4788 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4790 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4803 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4804 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4814 | 7 | — | 0100-giac-1.js |
| casHint | 4822 | 13 | — | 0100-giac-1.js |
| casLoad | 4838 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4842 | 9 | — | 0100-giac-1.js |
| casFailText | 4853 | 1 | — | 0100-giac-1.js |
| casPlain | 4860 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4861 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4866 | 6 | — | 0100-giac-1.js |
| casChecks | 4875 | 1 | — | 0100-giac-1.js |
| casSame | 4876 | 1 | — | 0100-giac-1.js |
| casClose | 4876 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4877 | 1 | — | 0100-giac-1.js |
| casCheck | 4877 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4884 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4914 | 21 | — | 0100-giac-1.js |
| casAngled | 4940 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4946 | 16 | — | 0100-giac-1.js |
| casSigned | 4965 | 9 | — | 0100-giac-1.js |
| casTry | 4975 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5123 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5146 | 64 | — | 0100-giac-1.js |
| whyNone | 5211 | 6 | — | 0100-giac-1.js |
| topArgs | 5218 | 10 | — | 0100-giac-1.js |
| orderNote | 5230 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5233 | 1 | — | 0100-giac-1.js |
| engineForm | 5234 | 1 | — | 0100-giac-1.js |
| exactAgain | 5245 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5256 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5294 | 15 | — | 0100-giac-1.js |
| quantityName | 5309 | 1 | — | 0100-giac-1.js |
| dimText | 5311 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5323 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5333 | 11 | — | 0100-giac-1.js |
| targetOf | 5344 | 13 | — | 0100-giac-1.js |
| dimSum | 5358 | 1 | — | 0100-giac-1.js |
| powersOf | 5359 | 1 | — | 0100-giac-1.js |
| sourceOf | 5361 | 12 | — | 0100-giac-1.js |
| KIND_NAME | 5375 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5376 | 1 | — | 0100-giac-1.js |
| otherKind | 5377 | 1 | — | 0100-giac-1.js |
| nearKind | 5380 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5416 | 25 | — | 0100-giac-1.js |
| showPreview | 5449 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5461 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5462 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5463 | 36 | — | 0100-giac-1.js |
| inchHint | 5502 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5516 | 1 | — | 0100-giac-1.js |
| symbolNote | 5519 | 21 | — | 0100-giac-1.js |
| inNote | 5541 | 4 | — | 0100-giac-1.js |
| inchNote | 5545 | 10 | — | 0100-giac-1.js |
| cutMessage | 5556 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5578 | 1 | — | 0100-giac-1.js |
| fieldStep | 5579 | 1 | — | 0100-giac-1.js |
| later | 5580 | 1 | — | 0100-giac-1.js |
| waits | 5581 | 1 | — | 0100-giac-1.js |
| commit | 5602 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5621 | 7 | — | 0100-giac-1.js |
| exactCame | 5631 | 3 | — | 0100-giac-1.js |
| commitWork | 5634 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5920 | 1 | — | 0100-giac-1.js |
| keptStale | 5921 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5925 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5929 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5939 | 12 | — | 0100-giac-1.js |
| keepLine | 5951 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5992 | 20 | — | 0100-giac-1.js |
| releaseKept | 6014 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6046 | 1 | — | 0100-giac-1.js |
| keptCut | 6053 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6104 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6129 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6157 | 16 | — | 0100-giac-1.js |
| definitionMade | 6173 | 27 | — | 0100-giac-1.js |
| setInput | 6200 | 12 | — | 0100-giac-1.js |
| hasAns | 6218 | 1 | — | 0110-giac-2.js |
| ansResolved | 6219 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6240 | 7 | — | 0110-giac-2.js |
| announce | 6272 | 7 | — | 0110-giac-2.js |
| formBoxes | 6305 | 1 | — | 0110-giac-2.js |
| cfRow | 6307 | 1 | — | 0110-giac-2.js |
| cfCol | 6308 | 1 | — | 0110-giac-2.js |
| cfOp | 6309 | 1 | — | 0110-giac-2.js |
| cfBig | 6310 | 1 | — | 0110-giac-2.js |
| cfT | 6311 | 1 | — | 0110-giac-2.js |
| cfLbl | 6312 | 1 | — | 0110-giac-2.js |
| textWidth | 6412 | 1 | — | 0110-giac-2.js |
| cfTeX | 6414 | 1 | — | 0110-giac-2.js |
| renderTeX | 6415 | 4 | — | 0110-giac-2.js |
| scanBox | 6423 | 11 | — | 0110-giac-2.js |
| boxText | 6435 | 5 | — | 0110-giac-2.js |
| asUnknown | 6443 | 5 | — | 0110-giac-2.js |
| formUnknown | 6451 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6453 | 9 | — | 0110-giac-2.js |
| formVar | 6463 | 5 | — | 0110-giac-2.js |
| formValue | 6468 | 10 | — | 0110-giac-2.js |
| eqNames | 6479 | 4 | — | 0110-giac-2.js |
| countEq | 6483 | 1 | — | 0110-giac-2.js |
| formProblems | 6485 | 36 | — | 0110-giac-2.js |
| formMissing | 6522 | 9 | — | 0110-giac-2.js |
| openForm | 6532 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6655 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6717 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6741 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6791 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6795 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6830 | 7 | — | 0110-giac-2.js |
| showCellPos | 6837 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6842 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6871 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6881 | 1 | — | 0110-giac-2.js |
| buildEquations | 6882 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6916 | 2 | — | 0110-giac-2.js |
| removeEquation | 6918 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6929 | 6 | — | 0110-giac-2.js |
| eqSide | 6936 | 5 | — | 0110-giac-2.js |
| solveExpr | 6941 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6955 | 4 | — | 0110-giac-2.js |
| closeForm | 6959 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6971 | 4 | — | 0110-giac-2.js |
| focusBox | 6978 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6987 | 11 | — | 0110-giac-2.js |
| formEnter | 7001 | 17 | — | 0110-giac-2.js |
| formChanged | 7018 | 68 | — | 0110-giac-2.js |
| revealResult | 7090 | 14 | — | 0110-giac-2.js |
| formInsert | 7105 | 17 | — | 0110-giac-2.js |
| formCalculate | 7122 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7155 | 8 | — | 0110-giac-2.js |
| formRestore | 7163 | 8 | — | 0110-giac-2.js |
| formRemember | 7172 | 19 | — | 0110-giac-2.js |
| keepDraft | 7194 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7199 | 5 | — | 0110-giac-2.js |
| formStep | 7205 | 14 | — | 0110-giac-2.js |
| formClear | 7219 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7230 | 23 | — | 0110-giac-2.js |
| matrixCells | 7254 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7264 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7277 | 8 | — | 0110-giac-2.js |
| tableIn | 7294 | 18 | — | 0110-giac-2.js |
| splitRow | 7312 | 1 | — | 0110-giac-2.js |
| pasteValue | 7319 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7327 | 10 | — | 0110-giac-2.js |
| pastedValues | 7338 | 7 | — | 0110-giac-2.js |
| pastedCells | 7346 | 8 | — | 0110-giac-2.js |
| pasteText | 7356 | 6 | — | 0110-giac-2.js |
| clipApi | 7365 | 1 | — | 0110-giac-2.js |
| clipShow | 7368 | 4 | — | 0110-giac-2.js |
| clipLook | 7372 | 8 | — | 0110-giac-2.js |
| clipPaste | 7380 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7393 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7462 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7471 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7500 | 27 | — | 0110-giac-2.js |
| parseBlock | 7528 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7542 | 21 | — | 0110-giac-2.js |
| formPaste | 7563 | 28 | — | 0110-giac-2.js |
| splitTop | 7593 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7604 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7647 | 9 | — | 0110-giac-2.js |
| hasX | 7662 | 1 | — | 0110-giac-2.js |
| r6 | 7663 | 1 | — | 0110-giac-2.js |
| eqVars | 7664 | 4 | — | 0110-giac-2.js |
| formGraphable | 7668 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7688 | 12 | — | 0110-giac-2.js |
| around | 7700 | 1 | — | 0110-giac-2.js |
| pairText | 7701 | 1 | — | 0110-giac-2.js |
| formGraph | 7702 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7786 | 11 | — | 0120-giac-3.js |
| plotSystem | 7798 | 15 | — | 0120-giac-3.js |
| matrixRows | 7824 | 15 | — | 0120-giac-3.js |
| graphRoute | 7839 | 39 | — | 0120-giac-3.js |
| graphOf | 7878 | 23 | — | 0120-giac-3.js |
| graphLabel | 7902 | 2 | — | 0120-giac-3.js |
| plottable | 7909 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7918 | 1 | — | 0120-giac-3.js |
| beforeClose | 7920 | 4 | — | 0120-giac-3.js |
| selectBox | 7926 | 17 | — | 0120-giac-3.js |
| firstPart | 7945 | 1 | — | 0120-giac-3.js |
| referenceParts | 7959 | 1 | — | 0120-giac-3.js |
| referenceText | 7960 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7961 | 1 | — | 0120-giac-3.js |
| lineRefs | 7963 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7964 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7991 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8013 | 1 | — | 0120-giac-3.js |
| refsPut | 8015 | 22 | — | 0120-giac-3.js |
| putAns | 8041 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8052 | 1 | — | 0120-giac-3.js |
| isOwnName | 8063 | 1 | — | 0120-giac-3.js |
| ansApart | 8064 | 1 | — | 0120-giac-3.js |
| ansFixed | 8065 | 12 | — | 0120-giac-3.js |
| ansNot | 8077 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8091 | 1 | — | 0120-giac-3.js |
| hasConstant | 8124 | 4 | — | 0120-giac-3.js |
| rowValue | 8129 | 9 | — | 0120-giac-3.js |
| insertText | 8142 | 1 | — | 0120-giac-3.js |
| wrapValue | 8143 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8146 | 7 | — | 0120-giac-3.js |
| roundHowText | 8154 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8160 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8166 | 1 | — | 0120-giac-3.js |
| sureZeros | 8171 | 5 | — | 0120-giac-3.js |
| farFrom | 8177 | 8 | — | 0120-giac-3.js |
| halfUlp | 8186 | 1 | — | 0120-giac-3.js |
| keptValue | 8194 | 10 | — | 0120-giac-3.js |
| applyUnc | 8206 | 1 | — | 0120-giac-3.js |
| settlePM | 8211 | 1 | — | 0120-giac-3.js |
| settleUnc | 8216 | 23 | — | 0120-giac-3.js |
| pmRight | 8256 | 1 | — | 0120-giac-3.js |
| lossKind | 8257 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8272 | 1 | — | 0120-giac-3.js |
| lossFound | 8276 | 18 | — | 0120-giac-3.js |
| settleLoss | 8296 | 35 | — | 0120-giac-3.js |
| lossPreview | 8333 | 6 | — | 0120-giac-3.js |
| decParts | 8341 | 1 | — | 0120-giac-3.js |
| sigDigits | 8343 | 1 | — | 0120-giac-3.js |
| roundSig | 8345 | 1 | — | 0120-giac-3.js |
| decAgree | 8347 | 1 | — | 0120-giac-3.js |
| curPrecision | 8349 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8353 | 1 | — | 0120-giac-3.js |
| ansBack | 8369 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8387 | 1 | — | 0120-giac-3.js |
| bigGet | 8393 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8396 | 1 | — | 0120-giac-3.js |
| bigTried | 8397 | 1 | — | 0120-giac-3.js |
| hpGet | 8398 | 1 | — | 0120-giac-3.js |
| selUnc | 8402 | 5 | — | 0120-giac-3.js |
| lineUsable | 8408 | 1 | — | 0120-giac-3.js |
| refApprox | 8410 | 7 | — | 0120-giac-3.js |
| refineRefs | 8421 | 36 | — | 0120-giac-3.js |
| askExact | 8465 | 6 | — | 0120-giac-3.js |
| askValue | 8471 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8480 | 12 | — | 0120-giac-3.js |
| knowSure | 8494 | 26 | — | 0120-giac-3.js |
| sureRefs | 8521 | 6 | — | 0120-giac-3.js |
| lineAgain | 8532 | 1 | — | 0120-giac-3.js |
| ungrouped | 8533 | 1 | — | 0120-giac-3.js |
| bigExact | 8534 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8575 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8587 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8593 | 4 | — | 0120-giac-3.js |
| insertResult | 8598 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8637 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8646 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8648 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8654 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8655 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8663 | 1 | — | 0120-giac-3.js |
| renderHistory | 8671 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8710 | 4 | — | 0120-giac-3.js |
| drawOlder | 8714 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8729 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8733 | 12 | — | 0120-giac-3.js |
| historyItem | 8746 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8809 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8835 | 16 | — | 0120-giac-3.js |
| oneItems | 8858 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8859 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8860 | 11 | — | 0120-giac-3.js |
| oneLines | 8871 | 14 | — | 0120-giac-3.js |
| edgeFade | 8887 | 6 | — | 0120-giac-3.js |
| fadeSel | 8897 | 1 | — | 0120-giac-3.js |
| fadesIn | 8898 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8911 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8923 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8954 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9006 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9007 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9015 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9050 | 1 | — | 0120-giac-3.js |
| historyMenu | 9051 | 93 | — | 0120-giac-3.js |
| functionOfX | 9147 | 8 | — | 0120-giac-3.js |
| outerParens | 9156 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9175 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9234 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9244 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9254 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9267 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9272 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9284 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9286 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9299 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9302 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9322 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9328 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9329 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9336 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9366 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9367 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9371 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9389 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9507 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9554 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9745 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9807 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9842 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9863 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10977 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10991 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10994 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11000 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11001 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11018 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11022 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11023 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11035 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11045 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11107 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11147 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11280 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11322 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11329 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11330 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11342 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11343 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11344 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11345 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11351 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11377 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11388 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11402 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11470 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11512 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11521 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11530 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11539 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11549 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11565 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11573 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11579 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11595 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11600 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11612 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11613 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11615 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11618 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11624 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11637 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11638 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11640 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11647 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11665 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11676 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11681 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11695 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11711 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11718 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11726 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11727 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11776 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11778 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11825 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11843 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11851 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11872 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11873 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11886 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11902 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11936 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11950 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11957 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11958 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11970 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11975 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12136 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12146 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12164 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12173 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12194 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12200 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12221 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12227 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12237 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12252 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12284 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12289 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12328 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12358 | 4 | — | 0150-a-line-of-the.js |
| layers | 12362 | 17 | — | 0150-a-line-of-the.js |
| panel | 12381 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12426 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12501 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12509 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12526 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12577 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12607 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12634 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12639 | 14 | — | 0160-examples.js |
| runStarter | 12653 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12663 | 1 | — | 0160-examples.js |
| useExample | 12805 | 4 | — | 0160-examples.js |
| openExamples | 12809 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12845 | 8 | — | 0170-catalogs.js |
| readCatalog | 12853 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12907 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12915 | 7 | — | 0170-catalogs.js |
| catName | 12963 | 1 | — | 0170-catalogs.js |
| openCatalog | 13125 | 68 | — | 0170-catalogs.js |
| localName | 13198 | 8 | — | 0170-catalogs.js |
| catalogRow | 13206 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13246 | 6 | — | 0170-catalogs.js |
| argSep | 13254 | 1 | — | 0170-catalogs.js |
| syntaxText | 13255 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13266 | 4 | — | 0170-catalogs.js |
| useItem | 13270 | 5 | — | 0170-catalogs.js |
| unitText | 13313 | 5 | — | 0170-catalogs.js |
| loadSugData | 13318 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13325 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13353 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13369 | 15 | — | 0170-catalogs.js |
| unitsIn | 13386 | 14 | — | 0170-catalogs.js |
| unitNote | 13400 | 1 | — | 0170-catalogs.js |
| conversionChips | 13428 | 13 | — | 0170-catalogs.js |
| nameChips | 13443 | 40 | — | 0170-catalogs.js |
| unitCategory | 13484 | 4 | — | 0170-catalogs.js |
| showSuggest | 13488 | 11 | — | 0170-catalogs.js |
| applySuggest | 13500 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13527 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13569 | 62 | — | 0170-catalogs.js |
| argContext | 13637 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13655 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13692 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13724 | 1 | — | 0180-plot.js |
| topParts | 13726 | 12 | — | 0180-plot.js |
| topEquals | 13739 | 9 | — | 0180-plot.js |
| polarText | 13749 | 1 | — | 0180-plot.js |
| lineItems | 13751 | 28 | — | 0180-plot.js |
| equal2dKey | 13783 | 1 | — | 0180-plot.js |
| equal2dFor | 13784 | 9 | — | 0180-plot.js |
| plotItems | 13793 | 7 | — | 0180-plot.js |
| itemDefines | 13803 | 1 | — | 0180-plot.js |
| boxKind | 13818 | 1 | — | 0180-plot.js |
| tRange | 13820 | 1 | — | 0180-plot.js |
| sampleCurve | 13822 | 28 | — | 0180-plot.js |
| marchCells | 13852 | 48 | — | 0180-plot.js |
| gridAxis | 13900 | 1 | — | 0180-plot.js |
| computeImplicit | 13902 | 50 | — | 0180-plot.js |
| implicitWindow | 13953 | 8 | — | 0180-plot.js |
| shownExpr | 13964 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13976 | 1 | — | 0190-sliders.js |
| fkLetters | 13979 | 4 | — | 0190-sliders.js |
| sliderLetters | 13983 | 10 | — | 0190-sliders.js |
| withSliders | 13994 | 4 | — | 0190-sliders.js |
| sliderOf | 14001 | 9 | — | 0190-sliders.js |
| sliderSet | 14010 | 5 | — | 0190-sliders.js |
| sliderValues | 14015 | 5 | — | 0190-sliders.js |
| sliderShown | 14020 | 1 | — | 0190-sliders.js |
| sliderBox | 14023 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14151 | 22 | — | 0190-sliders.js |
| sliderGif | 14175 | 39 | — | 0190-sliders.js |
| frameWithBand | 14215 | 12 | — | 0190-sliders.js |
| closedCurve | 14229 | 6 | — | 0190-sliders.js |
| selfCrossings | 14241 | 35 | — | 0190-sliders.js |
| crossesItself | 14276 | 40 | — | 0190-sliders.js |
| polarCover | 14325 | 42 | — | 0190-sliders.js |
| overlapShare | 14367 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14407 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14438 | 1 | — | 0190-sliders.js |
| curveValue | 14439 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14460 | 23 | — | 0190-sliders.js |
| computeCurves | 14483 | 12 | — | 0190-sliders.js |
| curvesBox | 14496 | 8 | — | 0190-sliders.js |
| drawCurves | 14504 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14524 | 10 | — | 0190-sliders.js |
| openPlot | 14534 | 213 | — | 0190-sliders.js |
| openPlotWith | 14755 | 30 | — | 0190-sliders.js |
| askEngine | 14790 | 4 | — | 0190-sliders.js |
| askNumber | 14799 | 4 | — | 0190-sliders.js |
| askText | 14805 | 1 | — | 0190-sliders.js |
| withoutC | 14809 | 8 | — | 0190-sliders.js |
| applyPending | 14818 | 45 | — | 0190-sliders.js |
| compute | 14863 | 98 | — | 0190-sliders.js |
| autoView | 14961 | 50 | — | 0190-sliders.js |
| ctlRoom | 15012 | 4 | — | 0190-sliders.js |
| withoutRoom | 15017 | 5 | — | 0190-sliders.js |
| gifRoom | 15023 | 5 | — | 0190-sliders.js |
| niceStep | 15028 | 6 | — | 0190-sliders.js |
| fmt | 15035 | 7 | — | 0190-sliders.js |
| gridValues | 15044 | 8 | — | 0190-sliders.js |
| viewOk | 15053 | 4 | — | 0190-sliders.js |
| draw | 15057 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15168 | 27 | — | 0190-sliders.js |
| shortValue | 15197 | 10 | — | 0190-sliders.js |
| zoom | 15207 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15238 | 134 | — | 0190-sliders.js |
| showPoint | 15372 | 22 | — | 0190-sliders.js |
| setItems | 15395 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15427 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15475 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15476 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15481 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15497 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15501 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15502 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15517 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15546 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15556 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15581 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15642 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15648 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15650 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15654 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15665 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15676 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15686 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15712 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15730 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15754 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15766 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15775 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15778 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15780 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15788 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15808 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15831 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15839 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15841 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15855 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15881 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15883 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15889 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15912 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15914 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15934 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15957 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15963 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15970 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15992 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16023 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16029 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16039 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16071 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16091 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16093 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16103 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16121 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16129 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16136 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16153 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16165 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16178 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16180 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16185 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16191 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16192 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16194 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16195 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16202 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16212 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16220 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16272 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16277 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16285 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16300 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16332 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16401 | 65 | — | 0230-area.js |
| syncAreaBox | 16467 | 8 | — | 0230-area.js |
| setAreaOpen | 16477 | 11 | — | 0230-area.js |
| revToggled | 16490 | 11 | — | 0230-area.js |
| revFailed | 16509 | 6 | — | 0230-area.js |
| revLit | 16515 | 1 | — | 0230-area.js |
| revTo3d | 16516 | 25 | — | 0230-area.js |
| revHint | 16543 | 13 | — | 0230-area.js |
| revReady | 16558 | 7 | — | 0230-area.js |
| buildShapes | 16569 | 27 | — | 0230-area.js |
| buildShapes2d | 16596 | 1 | — | 0230-area.js |
| drawShape2d | 16599 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16611 | 23 | — | 0230-area.js |
| areaG | 16634 | 1 | — | 0230-area.js |
| areaTyped | 16638 | 1 | — | 0230-area.js |
| areaPairChanged | 16639 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16711 | 16 | — | 0230-area.js |
| findCrossings | 16731 | 44 | — | 0230-area.js |
| crossingsOver | 16778 | 12 | — | 0230-area.js |
| niceNumber | 16792 | 14 | — | 0230-area.js |
| short | 16806 | 1 | — | 0230-area.js |
| splitRoots | 16808 | 8 | — | 0230-area.js |
| computeArea | 16819 | 12 | — | 0230-area.js |
| areaNotDrawn | 16832 | 10 | — | 0230-area.js |
| areaKey | 16843 | 4 | — | 0230-area.js |
| showAreaMode | 16847 | 7 | — | 0230-area.js |
| setAreaMode | 16854 | 11 | — | 0230-area.js |
| revealArea | 16866 | 9 | — | 0230-area.js |
| computeAreaOnly | 16876 | 95 | — | 0230-area.js |
| seriesY | 16973 | 11 | — | 0230-area.js |
| drawArea | 16984 | 88 | — | 0230-area.js |
| fmtK | 17073 | 5 | — | 0230-area.js |
| revState | 17079 | 4 | — | 0230-area.js |
| revUndoable | 17083 | 12 | — | 0230-area.js |
| revRestore | 17095 | 7 | — | 0230-area.js |
| revOpen | 17103 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17122 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17123 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17125 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17130 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17142 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17145 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17158 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17173 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17222 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17229 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17236 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17247 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17270 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17291 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17305 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17315 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17319 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17374 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17376 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17522 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17549 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17640 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17786 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17818 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17831 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17847 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17848 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17850 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17862 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17875 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17882 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17886 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17897 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18103 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18120 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18286 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18304 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18307 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18331 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18351 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18358 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18383 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18396 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18462 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18575 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18610 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18623 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18653 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18675 | 1 | — | 0260-volume.js |
| shapeTo3d | 18677 | 7 | — | 0260-volume.js |
| buildVolume3d | 18684 | 146 | — | 0260-volume.js |
| volumeAuto | 18832 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18844 | 7 | — | 0260-volume.js |
| drawSphere | 18853 | 26 | — | 0260-volume.js |
| clearVolume | 18880 | 8 | — | 0260-volume.js |
| setVolumeShade | 18890 | 15 | — | 0260-volume.js |
| solidNow | 18913 | 7 | — | 0260-volume.js |
| showSolidValues | 18920 | 17 | — | 0260-volume.js |
| solidRefresh | 18938 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18943 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18950 | 30 | — | 0260-volume.js |
| volumeSetup | 18981 | 10 | — | 0260-volume.js |
| realRegion | 19001 | 10 | — | 0260-volume.js |
| findRealRegion | 19011 | 58 | — | 0260-volume.js |
| signChanges | 19070 | 9 | — | 0260-volume.js |
| polar | 19079 | 1 | — | 0260-volume.js |
| regionExpr | 19082 | 6 | — | 0260-volume.js |
| regionNumeric | 19090 | 10 | — | 0260-volume.js |
| regionDigits | 19101 | 1 | — | 0260-volume.js |
| regionExact | 19107 | 1 | — | 0260-volume.js |
| regionIntegral | 19110 | 8 | — | 0260-volume.js |
| aboutValue | 19119 | 1 | — | 0260-volume.js |
| computeVolume | 19122 | 32 | — | 0260-volume.js |
| encOffer | 19157 | 9 | — | 0260-volume.js |
| computeSurface | 19168 | 71 | — | 0260-volume.js |
| encD | 19262 | 1 | — | 0260-volume.js |
| encGrid | 19264 | 5 | — | 0260-volume.js |
| encParts | 19270 | 22 | — | 0260-volume.js |
| encEdge | 19294 | 14 | — | 0260-volume.js |
| nearSimples | 19309 | 12 | — | 0260-volume.js |
| nearSimple | 19321 | 1 | — | 0260-volume.js |
| shiftSq | 19323 | 1 | — | 0260-volume.js |
| encValues | 19325 | 1 | — | 0260-volume.js |
| encRound | 19327 | 39 | — | 0260-volume.js |
| encRect | 19368 | 33 | — | 0260-volume.js |
| encSum | 19403 | 28 | — | 0260-volume.js |
| encNumeric | 19433 | 6 | — | 0260-volume.js |
| encText | 19440 | 12 | — | 0260-volume.js |
| encExpr | 19454 | 13 | — | 0260-volume.js |
| encIntegral | 19469 | 20 | — | 0260-volume.js |
| encRegion | 19492 | 34 | — | 0260-volume.js |
| computeEnclosed | 19527 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19617 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19618 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19631 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19643 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19664 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19666 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19766 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19839 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19856 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19856 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19858 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19866 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19881 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19889 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19895 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19930 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19940 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19952 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20036 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20042 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20051 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20130 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20132 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20141 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20166 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20197 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20263 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20283 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20296 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20307 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20308 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20314 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20372 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20373 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20373 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20374 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20375 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20376 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20377 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20414 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20428 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20429 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20435 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20459 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20468 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20503 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20510 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20513 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20520 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20538 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20545 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20573 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20580 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20585 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20586 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20776 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20789 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20839 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20847 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20863 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20897 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20915 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20916 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20923 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20929 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20941 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20946 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20961 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20980 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21001 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21051 | 10 | — | 0290-3d-plot-1.js |
| labText | 21062 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21065 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21066 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21077 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21092 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21097 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21116 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21131 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21160 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21162 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21164 | 1 | — | 0290-3d-plot-1.js |
| digits | 21166 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21176 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21180 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21187 | 29 | — | 0290-3d-plot-1.js |
| digText | 21217 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21226 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21228 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21230 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21234 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21246 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21326 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21335 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21351 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21358 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21531 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21558 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21587 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21608 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21620 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21633 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21646 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21704 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21707 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21736 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21814 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21845 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21886 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21931 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21938 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21944 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21953 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21958 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21964 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21965 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21966 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21970 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21971 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21972 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21980 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22032 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22056 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22113 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22143 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22176 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22200 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22207 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22266 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22273 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22484 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22503 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22546 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22549 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22550 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22552 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22556 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22562 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22677 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22726 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22746 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22881 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22894 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22951 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23072 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23237 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23280 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23481 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23502 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23504 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23515 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23534 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23565 | 1 | — | 0310-3d-plot-3.js |
| pp | 23567 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23570 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23577 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23587 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23594 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23632 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23672 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23680 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23687 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23717 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23719 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23726 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23743 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23757 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23832 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23947 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24017 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24046 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24099 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24124 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24183 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24195 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24447 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24451 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25238 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25251 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25272 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25303 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25523 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25524 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25526 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25535 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25536 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25538 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25541 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25542 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25548 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25559 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25560 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25573 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25606 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25620 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25640 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25663 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25687 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25707 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25724 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25729 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25735 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25749 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25750 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25767 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25793 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25804 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25828 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25841 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25867 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26410 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26416 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26418 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26437 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26495 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26499 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26505 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26513 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26525 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26730 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26792 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26795 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26798 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26799 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26800 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26826 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26833 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26845 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26854 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26874 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26897 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26903 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26907 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26926 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26964 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27008 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27042 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27044 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27045 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27051 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27053 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27065 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27078 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27090 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27101 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27120 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27133 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27155 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27162 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27174 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27179 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27224 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27252 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27267 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27315 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27538 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27563 | 14 | — | 0380-user-definitions.js |
| noteNames | 27578 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27597 | 8 | — | 0380-user-definitions.js |
| noArgument | 27606 | 1 | — | 0380-user-definitions.js |
| savedForm | 27608 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27613 | 30 | — | 0380-user-definitions.js |
| renameDef | 27647 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27658 | 5 | — | 0380-user-definitions.js |
| defsNow | 27664 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27670 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27686 | 1 | — | 0380-user-definitions.js |
| openDefs | 27687 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27842 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27850 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27869 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27897 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27907 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27908 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27917 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27928 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27938 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27982 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28003 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28015 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28028 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28041 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28042 | 28 | — | 0400-history-search-selection.js |
| selKey | 28075 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28076 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28100 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28125 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28133 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28162 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28170 | 12 | — | 0400-history-search-selection.js |
| selMore | 28182 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28255 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28260 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28272 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28273 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28289 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28298 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28328 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28342 | 7 | — | 0410-memory-keys.js |
| showMemory | 28349 | 10 | — | 0410-memory-keys.js |
| memOp | 28365 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28384 | 1 | — | 0410-memory-keys.js |
| memRecall | 28393 | 3 | — | 0410-memory-keys.js |
| memAdd | 28398 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28468 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28474 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28491 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28496 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28513 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28523 | 5 | — | 0420-what-is-new.js |
| CARDS | 28530 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28538 | 5 | — | 0420-what-is-new.js |
| closeNews | 28545 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28546 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28590 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28613 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28614 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28617 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28628 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28630 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28659 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28669 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28674 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28683 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28733 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28735 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28751 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28760 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28769 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28777 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28779 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28797 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28819 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28837 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28846 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28863 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28866 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28872 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28881 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28891 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28902 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28927 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28931 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28938 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28959 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28960 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28974 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28980 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28986 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29001 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29105 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29112 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29140 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29146 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29155 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29162 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29169 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29171 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29177 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29182 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29187 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29188 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29189 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29198 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29203 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29214 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29221 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29245 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29248 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29265 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29296 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29303 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29306 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29309 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29313 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29324 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29343 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29565 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29583 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29585 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29593 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29597 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29604 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29613 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29620 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29627 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29655 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29656 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29660 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29672 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29686 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29748 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29781 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29868 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29881 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29918 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29920 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29922 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29925 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29932 | 1 | — | 0440-everyday-calculations.js |
| grown | 29935 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29937 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30016 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30018 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30057 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30064 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30066 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30067 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30069 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30069 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30071 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30073 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30076 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30080 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30080 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30082 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30083 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30084 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30086 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30088 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30101 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30105 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30106 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30110 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30169 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30179 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30189 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30287 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30361 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30410 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30487 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30531 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30541 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30601 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30608 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30610 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30631 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30632 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30634 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30638 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30684 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30699 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30703 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30709 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30715 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30762 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30778 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30780 | 5 | — | 0460-statistics-1.js |
| statNum | 30786 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30801 | 5 | — | 0460-statistics-1.js |
| statVal | 30810 | 4 | — | 0460-statistics-1.js |
| statPlain | 30822 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30833 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30845 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30857 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30870 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30877 | 4 | — | 0460-statistics-1.js |
| statMedian | 30887 | 1 | — | 0460-statistics-1.js |
| statSum | 30891 | 5 | — | 0460-statistics-1.js |
| statOne | 30897 | 17 | — | 0460-statistics-1.js |
| allSame | 30917 | 1 | — | 0460-statistics-1.js |
| statLine | 30920 | 17 | — | 0460-statistics-1.js |
| statR2 | 30939 | 10 | — | 0460-statistics-1.js |
| statModels | 30950 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31067 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31081 | 1 | — | 0460-statistics-1.js |
| notePut | 31082 | 1 | — | 0460-statistics-1.js |
| noteSum | 31083 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31084 | 21 | — | 0460-statistics-1.js |
| slipKey | 31133 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31135 | 155 | — | 0460-statistics-1.js |
| importDecode | 31305 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31323 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31344 | 7 | — | 0460-statistics-1.js |
| importParse | 31352 | 33 | — | 0460-statistics-1.js |
| importFailText | 31385 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31396 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31411 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31487 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31511 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31517 | 2 | — | 0460-statistics-1.js |
| noteWord | 31521 | 1 | — | 0460-statistics-1.js |
| noteUses | 31523 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31537 | 689 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32231 | 9 | — | 0470-statistics-2.js |
| DISTS | 32241 | 7 | — | 0470-statistics-2.js |
| distCheck | 32250 | 7 | — | 0470-statistics-2.js |
| distPdf | 32258 | 14 | — | 0470-statistics-2.js |
| distMoments | 32293 | 7 | — | 0470-statistics-2.js |
| distRange | 32300 | 8 | — | 0470-statistics-2.js |
| distExpr | 32314 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32331 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32374 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32402 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32418 | 8 | — | 0470-statistics-2.js |
| tickNum | 32426 | 1 | — | 0470-statistics-2.js |
| binStep | 32430 | 10 | — | 0470-statistics-2.js |
| statPoly | 32441 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32462 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32464 | 1 | — | 0470-statistics-2.js |
| statsNow | 32470 | 1 | — | 0470-statistics-2.js |
| statsWith | 32477 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32489 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32512 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32526 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33276 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33280 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33281 | 1 | — | 0470-statistics-2.js |
| unitKind | 33292 | 1 | — | 0470-statistics-2.js |
| convUnits | 33295 | 1 | — | 0470-statistics-2.js |
| unitShort | 33297 | 1 | — | 0470-statistics-2.js |
| unitName | 33299 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33301 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33302 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33304 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33306 | 4 | — | 0470-statistics-2.js |
| plainText | 33316 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33318 | 6 | — | 0470-statistics-2.js |
| currencySign | 33325 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33330 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33332 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33335 | 1 | — | 0470-statistics-2.js |
| unitParts | 33337 | 12 | — | 0470-statistics-2.js |
| unitFind | 33350 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33364 | 33 | — | 0470-statistics-2.js |
| openConverter | 33399 | 5 | — | 0470-statistics-2.js |
| convertPane | 33411 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33418 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33871 | 1 | — | 0480-tools-1.js |
| toolMatches | 33872 | 6 | — | 0480-tools-1.js |
| toolTexts | 33883 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33896 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33905 | 4 | — | 0480-tools-1.js |
| toolMoment | 33914 | 1 | — | 0480-tools-1.js |
| toolCopy | 33915 | 1 | — | 0480-tools-1.js |
| toolKeep | 33916 | 1 | — | 0480-tools-1.js |
| toolMemo | 33918 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33919 | 1 | — | 0480-tools-1.js |
| itApi | 33920 | 8 | — | 0480-tools-1.js |
| loadCAD | 33929 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33935 | 4 | — | 0480-tools-1.js |
| cadApi | 33939 | 12 | — | 0480-tools-1.js |
| openCAD | 33951 | 4 | — | 0480-tools-1.js |
| pickCad | 33957 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33982 | 8 | — | 0480-tools-1.js |
| cadArrived | 33990 | 26 | — | 0480-tools-1.js |
| loadAR | 34017 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34020 | 4 | — | 0480-tools-1.js |
| arApi | 34026 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34033 | 3 | — | 0480-tools-1.js |
| loadTech | 34039 | 4 | — | 0480-tools-1.js |
| jsonOf | 34043 | 1 | — | 0480-tools-1.js |
| techApi | 34044 | 23 | — | 0480-tools-1.js |
| openTech | 34067 | 3 | — | 0480-tools-1.js |
| openToolLine | 34071 | 1 | — | 0480-tools-1.js |
| itKindOf | 34076 | 15 | — | 0480-tools-1.js |
| itWork | 34091 | 4 | — | 0480-tools-1.js |
| itPreview | 34096 | 8 | — | 0480-tools-1.js |
| itCommit | 34105 | 11 | — | 0480-tools-1.js |
| updateItBand | 34119 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34135 | 3 | — | 0480-tools-1.js |
| useTool | 34138 | 11 | — | 0480-tools-1.js |
| toolRow | 34149 | 5 | — | 0480-tools-1.js |
| openTools | 34154 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34220 | 2 | — | 0480-tools-1.js |
| PV | 34223 | 23 | — | 0480-tools-1.js |
| PHYS | 34248 | 146 | — | 0480-tools-1.js |
| sigDigits | 34395 | 8 | — | 0480-tools-1.js |
| sigRound | 34405 | 13 | — | 0480-tools-1.js |
| unitShow | 34419 | 1 | — | 0480-tools-1.js |
| supNum | 34420 | 1 | — | 0480-tools-1.js |
| unitDim | 34423 | 8 | — | 0480-tools-1.js |
| closedExpr | 34434 | 1 | — | 0480-tools-1.js |
| physValue | 34435 | 16 | — | 0480-tools-1.js |
| physParse | 34452 | 6 | — | 0480-tools-1.js |
| physAsk | 34471 | 1 | — | 0480-tools-1.js |
| physGate | 34473 | 21 | — | 0480-tools-1.js |
| physSolve | 34494 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34546 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34743 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34744 | 1 | — | 0480-tools-1.js |
| prRng | 34747 | 5 | — | 0480-tools-1.js |
| prGcd | 34752 | 1 | — | 0480-tools-1.js |
| prQ | 34753 | 1 | — | 0480-tools-1.js |
| prQtext | 34754 | 1 | — | 0480-tools-1.js |
| prPoly | 34757 | 9 | — | 0480-tools-1.js |
| prMake | 34767 | 75 | — | 0480-tools-1.js |
| prSteps | 34843 | 1 | — | 0480-tools-1.js |
| prAsk | 34844 | 6 | — | 0480-tools-1.js |
| prAnswer | 34851 | 8 | — | 0480-tools-1.js |
| prParts | 34860 | 7 | — | 0480-tools-1.js |
| prJudge | 34868 | 23 | — | 0480-tools-1.js |
| prHint | 34892 | 11 | — | 0480-tools-1.js |
| prRedo | 34903 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34904 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34905 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34909 | 2 | — | 0480-tools-1.js |
| prIsIT | 34911 | 1 | — | 0480-tools-1.js |
| prSub | 34912 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34913 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34914 | 76 | — | 0480-tools-1.js |
| prAskIT | 34990 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35016 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35028 | 18 | — | 0480-tools-1.js |
| prHintIT | 35047 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35075 | 32 | — | 0480-tools-1.js |
| itGoName | 35223 | 6 | — | 0490-tools-2.js |
| itGo | 35229 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35234 | 23 | — | 0490-tools-2.js |
| openITIndex | 35257 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35271 | 13 | — | 0490-tools-2.js |
| prPrint | 35284 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35294 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35404 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35488 | 1 | — | 0490-tools-2.js |
| cardOf | 35497 | 1 | — | 0490-tools-2.js |
| levelName | 35498 | 1 | — | 0490-tools-2.js |
| openLearn | 35499 | 30 | — | 0490-tools-2.js |
| cardGraph | 35530 | 37 | — | 0490-tools-2.js |
| cardExample | 35571 | 18 | — | 0490-tools-2.js |
| cardSection | 35589 | 1 | — | 0490-tools-2.js |
| symLearned | 35606 | 1 | — | 0490-tools-2.js |
| symDictInto | 35607 | 25 | — | 0490-tools-2.js |
| symExample | 35636 | 7 | — | 0490-tools-2.js |
| symSlider | 35644 | 28 | — | 0490-tools-2.js |
| openSymCard | 35673 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35700 | 33 | — | 0490-tools-2.js |
| openCard | 35734 | 34 | — | 0490-tools-2.js |
| autoArgs | 35769 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35770 | 27 | — | 0490-tools-2.js |
| keyWhere | 35801 | 8 | — | 0490-tools-2.js |
| howShown | 35809 | 1 | — | 0490-tools-2.js |
| howGo | 35810 | 1 | — | 0490-tools-2.js |
| howRow | 35811 | 9 | — | 0490-tools-2.js |
| cardForLine | 35821 | 24 | — | 0490-tools-2.js |
| cardKeys | 35846 | 1 | — | 0490-tools-2.js |
| cardHow | 35851 | 7 | — | 0490-tools-2.js |
| lsE | 35859 | 1 | — | 0490-tools-2.js |
| lsS | 35860 | 1 | — | 0490-tools-2.js |
| ownText | 35862 | 1 | — | 0490-tools-2.js |
| lessonFill | 35873 | 10 | — | 0490-tools-2.js |
| prHow | 35885 | 1 | — | 0490-tools-2.js |
| unitSheet | 35888 | 10 | — | 0490-tools-2.js |
| newestLine | 35901 | 1 | — | 0490-tools-2.js |
| openToolId | 35902 | 1 | — | 0490-tools-2.js |
| open3dTry | 35903 | 7 | — | 0490-tools-2.js |
| needLine | 35910 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35911 | 36 | — | 0490-tools-2.js |
| openAppCard | 35947 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35966 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35971 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35979 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35991 | 8 | — | 0500-lists.js |
| openLists | 35999 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36023 | 2 | — | 0510-result-actions.js |
| copyActs | 36025 | 1 | — | 0510-result-actions.js |
| valueSheet | 36026 | 6 | — | 0510-result-actions.js |
| resultSheet | 36040 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36053 | 7 | — | 0510-result-actions.js |
| keepResult | 36068 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36246 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36454 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36497 | 1 | — | 0520-settings.js |
| updateChips | 36498 | 12 | — | 0520-settings.js |
| fitBar | 36518 | 6 | — | 0520-settings.js |
| fitEntry | 36543 | 27 | — | 0520-settings.js |
| fieldInSight | 36572 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36582 | 10 | — | 0520-settings.js |
| precisionOther | 36593 | 6 | — | 0520-settings.js |
| cycle | 36599 | 7 | — | 0520-settings.js |
| quickNow | 36610 | 1 | — | 0520-settings.js |
| quickSheet | 36611 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36633 | 6 | — | 0520-settings.js |
| saveSettings | 36644 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36662 | 5 | — | 0530-about.js |
| shareApp | 36668 | 6 | — | 0530-about.js |
| sendFeedback | 36676 | 9 | — | 0530-about.js |
| openAbout | 36685 | 51 | — | 0530-about.js |
| loadLicenses | 36737 | 10 | — | 0530-about.js |
| openLicenses | 36747 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36776 | 1 | — | 0540-pro.js |
| proPrompt | 36782 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36819 | 5 | — | 0540-pro.js |
| openTerms | 36827 | 1 | — | 0540-pro.js |
| cautionLine | 36833 | 4 | — | 0540-pro.js |
| joinSentences | 36838 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36843 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36855 | 1 | — | 0540-pro.js |
| PRO_LINE | 36857 | 24 | — | 0540-pro.js |
| PRO_INFO | 36882 | 32 | — | 0540-pro.js |
| proFeatures | 36918 | 7 | — | 0540-pro.js |
| proIco | 36948 | 6 | — | 0540-pro.js |
| freeFeatures | 36955 | 6 | — | 0540-pro.js |
| openPro | 36961 | 7 | — | 0540-pro.js |
| proStrip | 36972 | 18 | — | 0540-pro.js |
| fillPro | 36990 | 78 | — | 0540-pro.js |
| buyPro | 37068 | 4 | — | 0540-pro.js |
| restorePro | 37072 | 5 | — | 0540-pro.js |
| proChanged | 37078 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37094 | 30 | — | 0550-export.js |
| plainNumber | 37129 | 4 | — | 0550-export.js |
| clearHistImport | 37141 | 4 | histImport | 0550-export.js |
| importHistory | 37145 | 6 | histImport | 0550-export.js |
| csvContext | 37166 | 6 | — | 0550-export.js |
| readContext | 37172 | 13 | — | 0550-export.js |
| mapSnapshot | 37185 | 1 | — | 0550-export.js |
| fitFormOk | 37190 | 1 | — | 0550-export.js |
| histArith | 37191 | 1 | — | 0550-export.js |
| histValueOk | 37192 | 1 | — | 0550-export.js |
| saysExact | 37195 | 1 | — | 0550-export.js |
| keptValueOk | 37196 | 1 | — | 0550-export.js |
| histDec | 37204 | 1 | — | 0550-export.js |
| histKindCell | 37212 | 1 | — | 0550-export.js |
| histValueCell | 37220 | 1 | — | 0550-export.js |
| histSolFits | 37223 | 9 | — | 0550-export.js |
| histValueFits | 37235 | 21 | — | 0550-export.js |
| histToolFromFile | 37260 | 15 | — | 0550-export.js |
| exprForm | 37279 | 1 | — | 0550-export.js |
| histKeyExpr | 37280 | 1 | — | 0550-export.js |
| histFromComma | 37282 | 7 | — | 0550-export.js |
| histFromFile | 37293 | 6 | — | 0550-export.js |
| histExprFromFile | 37302 | 4 | — | 0550-export.js |
| histMinute | 37308 | 1 | — | 0550-export.js |
| histFileSame | 37321 | 23 | — | 0550-export.js |
| histAnswerKey | 37347 | 6 | — | 0550-export.js |
| histSameLine | 37356 | 2 | — | 0550-export.js |
| renumberRead | 37362 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37377 | 6 | — | 0550-export.js |
| parseHistoryFile | 37384 | 94 | — | 0550-export.js |
| histCsvKey | 37503 | 1 | — | 0550-export.js |
| readHistoryFile | 37512 | 85 | histPinned | 0550-export.js |
| historyFileText | 37601 | 1 | — | 0550-export.js |
| exportHistory | 37604 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37635 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37640 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37648 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37658 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37664 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37673 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37691 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37721 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37744 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37751 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37788 | 7 | — | 0570-back-pause.js |
| resetKeys | 37799 | 5 | — | 0570-back-pause.js |
| resetSheet | 37804 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37829 | 12 | — | 0570-back-pause.js |
| undoReady | 37843 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37847 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37849 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37852 | 7 | — | 0570-back-pause.js |
| resetAll | 37859 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37889 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37898 | 23 | — | 0570-back-pause.js |
| defsOf | 37921 | 1 | — | 0570-back-pause.js |
| namesGone | 37923 | 10 | — | 0570-back-pause.js |
| putBackLater | 37936 | 7 | — | 0570-back-pause.js |
| lostSheet | 37945 | 10 | — | 0570-back-pause.js |
| resetUndo | 37955 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38016 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38025 | 4 | — | 0570-back-pause.js |
| plainObj | 38029 | 1 | — | 0570-back-pause.js |
| keptInner | 38031 | 1 | — | 0570-back-pause.js |
| nameOk | 38033 | 1 | — | 0570-back-pause.js |
| textOk | 38034 | 1 | — | 0570-back-pause.js |
| defVarOk | 38035 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38036 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38039 | 2 | — | 0570-back-pause.js |
| backupValue | 38042 | 57 | — | 0570-back-pause.js |
| backupCheck | 38102 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38151 | 4 | — | 0570-back-pause.js |
| utf8Size | 38176 | 10 | — | 0570-back-pause.js |
| megabytes | 38186 | 1 | — | 0570-back-pause.js |
| groupedInt | 38187 | 1 | — | 0570-back-pause.js |
| backupOver | 38189 | 35 | — | 0570-back-pause.js |
| backupData | 38225 | 24 | — | 0570-back-pause.js |
| backupExport | 38249 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38286 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38300 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38318 | 13 | — | 0570-back-pause.js |
| backupArrived | 38332 | 7 | — | 0570-back-pause.js |
| backupSheet | 38340 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38370 | 1 | — | 0570-back-pause.js |
| defineEach | 38372 | 13 | — | 0570-back-pause.js |
| backupApply | 38385 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38436 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38437 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38470 | 3 | — | 0580-boot.js |
| activeSkin | 38473 | 1 | — | 0580-boot.js |
| skinFace | 38475 | 6 | — | 0580-boot.js |
| openSettingAt | 38482 | 8 | — | 0580-boot.js |
| openThemes | 38491 | 5 | — | 0580-boot.js |
| closeSkinTip | 38501 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38502 | 21 | skinTip | 0580-boot.js |
| tellBars | 38526 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38536 | 7 | — | 0580-boot.js |
| addKeyHint | 38544 | 4 | — | 0580-boot.js |
| syncKeyHints | 38548 | 6 | — | 0580-boot.js |
| fitKeyHints | 38556 | 13 | — | 0580-boot.js |
| applyTheme | 38570 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38601 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38626 | 19 | — | 0580-boot.js |
| chooseLanguage | 38648 | 5 | — | 0580-boot.js |
| langAutoLabel | 38654 | 5 | — | 0580-boot.js |
| langAutoNote | 38659 | 1 | — | 0580-boot.js |
| setLanguage | 38660 | 25 | — | 0580-boot.js |
| boot | 38709 | 29 | — | 0580-boot.js |
| startupMark | 38743 | 8 | — | 0580-boot.js |
| startEngine | 38751 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
